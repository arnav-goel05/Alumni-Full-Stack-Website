// @ts-nocheck
import { Anchor, Avatar, Button, Center, ColorInput, Grid, Group, Modal, NativeSelect, NumberInput, PasswordInput, Stack, Text, Textarea, TextInput } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DrawerNav from "../components/drawerNav";
import HeaderNav from "../components/headerNav";
import { sendPasswordResetEmail, updateEmail } from "firebase/auth";
import { auth, db } from "../firebase-config";
import { showNotification } from '@mantine/notifications';
import { doc, setDoc, getDoc, updateDoc, deleteDoc, arrayUnion, arrayRemove, collection, query, where, getDocs } from "firebase/firestore";

const Settings = () => {

    let navigate = useNavigate();
    const matches = useMediaQuery('(min-width: 1120px)');
    const matches2 = useMediaQuery('(min-width: 993px)');
    const [name, setName] = useState(sessionStorage.getItem("name") || "")
    const [enrolmentNumber, setEnrolmentNumber] = useState(sessionStorage.getItem("id") || "")
    const [grade, setGrade] = useState(parseInt(sessionStorage.getItem("grade") || "0"))
    const [board, setBoard] = useState(sessionStorage.getItem("board") || "")
    const [section, setSection] = useState(sessionStorage.getItem("section") || "")
    const [avatarColor, setAvatarColor] = useState(sessionStorage.getItem("avatar color") || "")
    const [house, setHouse] = useState(sessionStorage.getItem("house") || "")
    const [email, setEmail] = useState(sessionStorage.getItem("email") || "")
    const [status, setStatus] = useState(sessionStorage.getItem("status") || "")
    const [password, setPassword] = useState(sessionStorage.getItem("password") || "")
    const [avatarInitial, setAvatarInitial] = useState(sessionStorage.getItem("avatar initial") || "")
    const [gradeError, setGradeError] = useState('')
    const [enrolmentNumberError, setEnrolmentNumberError] = useState('')
    const [emailError, setEmailError] = useState('')
    const [university, setUniversity] = useState(sessionStorage.getItem("university") || "")
    const [degree, setDegree] = useState(sessionStorage.getItem('degree') || "")
    const [graduationYear, setGraduationYear] = useState(parseInt(sessionStorage.getItem("graduation year") || "0"))
    const [universityYear, setUniversityYear] = useState(parseInt(sessionStorage.getItem("university year") || "0"))
    const [passwordError, setPasswordError] = useState('')
    const [graduationYearError, setGraduationYearError] = useState('')
    const [universityYearError, setUniversityYearError] = useState('')
    const [descriptionError, setDescriptionError] = useState('')
    const [description, setDescription] = useState(sessionStorage.getItem("description") || "")
    const [opened4, setOpened4] = useState(false)

    const passwordReset = () => {
        sendPasswordResetEmail(auth, email)
            .then(() => {
                showNotification({
                    title: 'Password reset',
                    message: 'The link has been sent your email, please check your inbox.',
                })
            })
            .catch((error) => {
                alert(error.message)
            })
    }

    useEffect(() => {
        checkUser()
        console.log(status)
    }, [])

    const updatePosts = async (data: any, id: string) => {
        if (data == sessionStorage.getItem("id")) {
            await updateDoc(doc(db, "Posts", id), {
                "author avatar color": avatarColor,
                "author avatar initial": avatarInitial,
            })
        }
    }

    const updateComments = async (data: any[], id: string) => {
        let count = -1
        data.map(async (item: any) => {
            count += 1
            if (item["author id"] == sessionStorage.getItem("id")) {
                await updateDoc(doc(db, "Posts", id), {
                    commentsContent: arrayUnion({ "author avatar color": avatarColor, "author avatar initial": avatarInitial, "author id": item["author id"], "author name": name, "message": item["message"] })
                })
                await updateDoc(doc(db, "Posts", id), {
                    commentsContent: arrayRemove({ "author avatar color": item["author avatar color"], "author avatar initial": item["author avatar initial"], "author id": item["author id"], "author name": item["author name"], "message": item["message"] }),
                })
            }
        })
    }

    const updatePostId = async (id: string) => {
        await updateDoc(doc(db, "Posts", id), {
            "author id": enrolmentNumber
        })
    }

    const updateDetails = async (e?: React.FormEvent) => {
        setGradeError('')
        setEnrolmentNumberError('')
        setPasswordError('')
        setEmailError('')
        setGraduationYearError('')
        setUniversityYearError('')
        setDescriptionError('')
        /*if (email != sessionStorage.getItem("email")) {
            updateEmail(auth.currentUser, email)
                .catch((error) => {
                    alert(error.message)
                    setEmailError(error.message)
                    return;
                })
        }*/
        if (avatarColor != sessionStorage.getItem("avatar color") || avatarInitial != sessionStorage.getItem("avatar initial") || name != sessionStorage.getItem("name")) {
            const q = query(collection(db, "Posts"))
            const querySnapshot = await getDocs(q);
            querySnapshot.forEach((doc) => {
                updatePosts(doc.data()["author id"], doc.id)
                updateComments(doc.data().commentsContent, doc.id)
            });

        }
        if (status == "Student") {
            if (grade < 1) {
                setGradeError("It cannot be zero or negative.")
                return
            }
            if (enrolmentNumber != sessionStorage.getItem("id")) {
                const docRef = doc(db, status, enrolmentNumber);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setEnrolmentNumberError("Enrolment number already in use.")
                    return
                } else {
                    alert("no")
                    await setDoc(doc(db, status, enrolmentNumber), {
                        name: name,
                        grade: grade,
                        board: board,
                        section: section,
                        house: house,
                        "enrolment number": enrolmentNumber,
                        email: email,
                        password: password,
                        "avatar color": avatarColor,
                        "avatar initial": avatarInitial
                    });
                    const Ref = collection(db, "Posts");
                    const q = query(Ref, where("author id", "==", sessionStorage.getItem("id")));
                    const querySnapshot = await getDocs(q);
                    querySnapshot.forEach((doc) => {
                        updatePostId(doc.id)
                    });
                    await deleteDoc(doc(db, status, sessionStorage.getItem("id")));
                    sessionStorage.setItem("name", name)
                    sessionStorage.setItem("grade", grade)
                    sessionStorage.setItem("board", board)
                    sessionStorage.setItem("section", section)
                    sessionStorage.setItem("house", house)
                    sessionStorage.setItem("id", enrolmentNumber)
                    sessionStorage.setItem("email", email)
                    sessionStorage.setItem("password", password)
                    sessionStorage.setItem("avatar color", avatarColor)
                    sessionStorage.setItem("avatar initial", avatarInitial)
                    sessionStorage.setItem("status", status)
                    window.location.reload(false);
                }
            } else {
                const Ref = doc(db, status, enrolmentNumber)
                await updateDoc(Ref, {
                    name: name,
                    grade: grade,
                    board: board,
                    section: section,
                    house: house,
                    "enrolment number": enrolmentNumber,
                    email: email,
                    password: password,
                    "avatar color": avatarColor,
                    "avatar initial": avatarInitial,
                })
                sessionStorage.setItem("name", name)
                sessionStorage.setItem("grade", grade)
                sessionStorage.setItem("board", board)
                sessionStorage.setItem("section", section)
                sessionStorage.setItem("house", house)
                sessionStorage.setItem("id", enrolmentNumber)
                sessionStorage.setItem("email", email)
                sessionStorage.setItem("password", password)
                sessionStorage.setItem("avatar color", avatarColor)
                sessionStorage.setItem("avatar initial", avatarInitial)
                sessionStorage.setItem("status", status)
                window.location.reload(false);
            }
        } else if (status == "Alumni") {
            if (graduationYear < 1) {
                setGraduationYearError("It cannot be zero or negative")
                return
            }
            if (universityYear < 1) {
                setUniversityYearError("It cannot be zero or negative")
                return
            }
            const arr = description.split(' ')
            const arrLength = arr.filter(word => word !== '').length
            if (arrLength < 100) {
                setDescriptionError('Word count is less than 100')
                return
            }
            if (email != sessionStorage.getItem("id")) {
                const docRef = doc(db, status, email);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setEmailError("Email already in use.")
                    return
                } else {
                    await setDoc(doc(db, status, email), {
                        name: name,
                        university: university,
                        degree: degree,
                        "graduation year": graduationYear,
                        "university year": universityYear,
                        description: description,
                        email: email,
                        password: password,
                        "avatar color": '#' + randomColor,
                        "avatar initial": name[0],
                    });
                    await deleteDoc(doc(db, status, sessionStorage.getItem("id")));
                    sessionStorage.setItem("name", name)
                    sessionStorage.setItem("email", email)
                    sessionStorage.setItem("id", email)
                    sessionStorage.setItem("password", password)
                    sessionStorage.setItem("degree", degree)
                    sessionStorage.setItem("graduation year", graduationYear)
                    sessionStorage.setItem("university year", universityYear)
                    sessionStorage.setItem("description", description)
                    sessionStorage.setItem("university", university)
                    sessionStorage.setItem("avatar color", avatarColor)
                    sessionStorage.setItem("avatar initial", avatarInitial)
                    sessionStorage.setItem("status", status)
                    window.location.reload(false);
                }
            } else {
                const Ref = doc(db, status, email)
                await updateDoc(Ref, {
                    name: name,
                    university: university,
                    degree: degree,
                    "graduation year": graduationYear,
                    "university year": universityYear,
                    description: description,
                    email: email,
                    password: password,
                    "avatar color": avatarColor,
                    "avatar initial": avatarInitial,
                })
                sessionStorage.setItem("name", name)
                sessionStorage.setItem("email", email)
                sessionStorage.setItem("id", email)
                sessionStorage.setItem("password", password)
                sessionStorage.setItem("degree", degree)
                sessionStorage.setItem("graduation year", graduationYear)
                sessionStorage.setItem("university year", universityYear)
                sessionStorage.setItem("description", description)
                sessionStorage.setItem("university", university)
                sessionStorage.setItem("avatar color", avatarColor)
                sessionStorage.setItem("avatar initial", avatarInitial)
                sessionStorage.setItem("status", status)
                window.location.reload(false);
            }
        }
    }

    const checkUser = () => {
        if (sessionStorage.getItem("id") == undefined) {
            setOpened4(true)
        }
    }


    const detailsSec2 = () => {
        if (status == "Student") {
            return (
                <>
                    <TextInput disabled value={enrolmentNumber} onChange={(event) => setEnrolmentNumber(event.currentTarget.value)} label="Enrolment number" error={enrolmentNumberError}></TextInput>
                    <NumberInput error={gradeError} style={{ marginTop: "20px" }} hideControls value={grade} onChange={(val) => setGrade(val)} label="Grade"></NumberInput>
                    <NativeSelect value={board} style={{ marginTop: "20px" }} onChange={(event) => setBoard(event.currentTarget.value)} data={['IGCSE', 'ICSE', 'AS', 'A2', 'ISC']} label="Board" />
                    <NativeSelect value={section} style={{ marginTop: "20px" }} onChange={(event) => setSection(event.currentTarget.value)} data={['None', 'A', 'B', 'C', 'D', 'E', 'F']} label="Section" />
                    <NativeSelect style={{ marginTop: "20px" }} value={house} onChange={(event) => setHouse(event.currentTarget.value)} data={['Spring', 'Glacier', 'Lake', 'Oasis']} label="House" />
                </>
            )
        } else if (status == "Alumni") {
            return (
            <>
                <TextInput value={university} onChange={(event) => setUniversity(event.currentTarget.value)} label="University"></TextInput>
                <TextInput value={degree} style={{ marginTop: "20px" }} onChange={(event) => setDegree(event.currentTarget.value)} label="Degree" ></TextInput>
                <NumberInput hideControls error={graduationYearError} value={graduationYear} onChange={(val) => setGraduationYear(val)} label="Graduation year" style={{ marginTop: "15px" }} ></NumberInput>
                <NumberInput hideControls error={universityYearError} value={universityYear} onChange={(val) => setUniversityYear(val)} label="University year" style={{ marginTop: "15px" }} ></NumberInput>
                <Textarea error={descriptionError} value={description} onChange={(event) => setDescription(event.currentTarget.value)} label="Description" style={{ marginTop: "15px" }} />
            </>)
        }
    }

    const detailsSec1 = () => {
        if (status == "Student" || status == "Alumni") {
            return (
                <>
                    <Avatar size="143px" styles={{ placeholder: { backgroundColor: `${sessionStorage.getItem("avatar color")}`, color: "white" } }}><Text style={{ fontSize: "40px" }}>{sessionStorage.getItem("avatar initial")}</Text></Avatar>
                    <ColorInput value={avatarColor} onChange={setAvatarColor} style={{ marginTop: "20px" }} placeholder="Pick color" label="Avatar color" />
                    <TextInput value={avatarInitial} style={{ marginTop: "20px" }} onChange={(event) => setAvatarInitial(event.currentTarget.value)} label="Avatar initial"></TextInput>
                    <TextInput value={name} style={{ marginTop: "20px" }} onChange={(event) => setName(event.currentTarget.value)} label="Name"></TextInput>
                </>
            )
        }
    }

    const detailsSec3 = () => {
        if (status == "Student" || status == "Alumni") {
            return (
                <>
                    <TextInput disabled type="email" error={emailError} value={email} onChange={(event) => setEmail(event.currentTarget.value)} label="Your email" ></TextInput>
                    <PasswordInput disabled error={passwordError} value={password} onChange={(event) => setPassword(event.currentTarget.value)} label="Password" style={{ marginTop: "20px" }} />
                    <Button onClick={() => { passwordReset() }} style={{ marginTop: "30px" }} fullWidth color="dark">Password reset email</Button>
                    <Text style={{ marginTop: "30px" }}>You will receive an email through which you can change your password. It may take a couple of minutes. Thank you for your patience.</Text>
                    <Button onClick={() => { updateDetails() }} style={{ marginTop: "30px" }} fullWidth>Update details</Button>
                </>
            )
        }
    }

    return (
        <>

            <Modal centered opened={opened4} onClose={() => {}} withCloseButton={false}>
                <div>
                    <Text>Please login in or register before continuing.</Text>
                    <Anchor href="login" underline={false}>
                        <Button style={{ marginTop: "10px" }} fullWidth>Login in</Button>
                    </Anchor>
                    <Anchor href="join-now" underline={false}>
                        <Button style={{ marginTop: "10px" }} fullWidth>Register</Button>
                    </Anchor>
                </div>
            </Modal>

            {matches ? <HeaderNav /> : <DrawerNav />}
            <div style={{ height: `calc(100vh - 140px)`, margin: "40px", padding: "0px" }}>

                <Grid justify="center" align="center" style={{ margin: "0px", padding: "0px", height: "100%" }}>
                    {matches2 ? <>
                        <Grid.Col md={4} style={{ padding: "50px", width: "100%" }}>
                            {detailsSec1()}
                        </Grid.Col>

                        <Grid.Col md={4} style={{ padding: "50px" }}>
                            {detailsSec2()}
                        </Grid.Col>
                        <Grid.Col md={4} style={{ padding: "50px" }}>
                            {detailsSec3()}
                        </Grid.Col>
                    </> :
                        <><Grid.Col span={12} style={{ padding: "0px", width: "100%" }}>
                            {detailsSec1()}
                            <div style={{ marginTop: "20px" }}></div>
                            {detailsSec2()}
                            <div style={{ marginTop: "20px" }}></div>
                            {detailsSec3()}
                            <div style={{ marginBottom: "20px" }}></div>
                        </Grid.Col></>}
                </Grid>
            </div>
        </>
    )
}

export default Settings