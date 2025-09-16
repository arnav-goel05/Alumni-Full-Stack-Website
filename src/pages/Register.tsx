import { Button, Center, ColorInput, Divider, Grid, Group, NativeSelect, NumberInput, PasswordInput, Stepper, Text, Textarea, TextInput } from "@mantine/core";
import { useElementSize, useMediaQuery } from "@mantine/hooks";
import { useEffect, useRef, useState } from "react";
import { doc, setDoc, getDoc } from "firebase/firestore";
import DrawerNav from "../components/drawerNav"
import HeaderNav from "../components/headerNav"
import { db, auth } from "../firebase-config";
import { sendSignInLinkToEmail, createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Register = () => {
    let navigate = useNavigate();
    const matches = useMediaQuery('(min-width: 1120px)');
    const matches2 = useMediaQuery('(min-width: 993px)');
    const [status, setStatus] = useState('Student')
    const [enrolmentNumber, setEnrolmentNumber] = useState('')
    const [password, setPassword] = useState('')
    const [grade, setGrade] = useState(0)
    const [board, setBoard] = useState('')
    const [section, setSection] = useState('')
    const [house, setHouse] = useState('')
    const [email, setEmail] = useState('')
    const [name, setName] = useState('')
    const [university, setUniversity] = useState('')
    const [degree, setDegree] = useState('')
    const [graduationYear, setGraduationYear] = useState(0)
    const [universityYear, setUniversityYear] = useState(0)
    const [description, setDescription] = useState('')
    const [gradeError, setGradeError] = useState('')
    const [enrolmentNumberError, setEnrolmentNumberError] = useState('')
    const [emailError, setEmailError] = useState('')
    const [passwordError, setPasswordError] = useState('')
    const [graduationYearError, setGraduationYearError] = useState('')
    const [universityYearError, setUniversityYearError] = useState('')
    const [descriptionError, setDescriptionError] = useState('')

    function shuffle(array: any[]): void {
        array.sort(() => Math.random() - 0.5);
      }

    const submission = async (e: React.FormEvent) => {
        e.preventDefault()
        setGradeError('')
        setEnrolmentNumberError('')
        setPasswordError('')
        setEmailError('')
        setGraduationYearError('')
        setUniversityYearError('')
        setDescriptionError('')
        if (status == "Student") {
            if (grade < 1) {
                setGradeError("It cannot be zero or negative.")
                return
            }
            const docRef = doc(db, status, enrolmentNumber);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setEnrolmentNumberError("Enrolment number already in use.")
                return
            }
            createUserWithEmailAndPassword(auth, email, password)
                .then(async () => {
                    const colors = ['#25262b', '#868e96', '#fa5252', '#e64980', '#be4bdb', '#7950f2', '#4c6ef5', '#228be6', '#15aabf', '#12b886', '#40c057', '#82c91e', '#fab005', '#fd7e14']
                    shuffle(colors)
                    await setDoc(doc(db, status, enrolmentNumber), {
                        name: name,
                        grade: grade,
                        board: board,
                        section: section,
                        house: house,
                        "enrolment number": enrolmentNumber,
                        email: email,
                        password: password,
                        "avatar color": colors[0],
                        "avatar initial": name[0]
                    });
                    sessionStorage.setItem("name", name)
                    sessionStorage.setItem("grade", grade.toString())
                    sessionStorage.setItem("board", board)
                    sessionStorage.setItem("section", section)
                    sessionStorage.setItem("house", house)
                    sessionStorage.setItem("id", enrolmentNumber)
                    sessionStorage.setItem("email", email)
                    sessionStorage.setItem("password", password)
                    sessionStorage.setItem("avatar color", colors[0])
                    sessionStorage.setItem("avatar initial", name[0])
                    sessionStorage.setItem("status", status)
                    navigate("/");
                })
                .catch((error) => {
                    if (error.message == "Firebase: Error (auth/invalid-email).") {
                        setEmailError("Invalid email.")
                        return
                    } else if (error.message == "Firebase: Password should be at least 6 characters (auth/weak-password).") {
                        setPasswordError("Password should be atleast 6 characters.")
                        return
                    } else if (error.message == "Firebase: Error (auth/email-already-in-use).") {
                        setEmailError("Email is already in use.")
                        return
                    } else {
                        alert(error.message)
                        return
                    }
                });

            /*sendSignInLinkToEmail(auth, email, actionCodeSettings)
            .then(() => {
                window.localStorage.setItem('emailForSignIn', email);
                console.log("yes")
            })*/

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
            const docRef = doc(db, status, email);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setEmailError("Email already in use.")
                return
            }
            createUserWithEmailAndPassword(auth, email, password)
                .then(async () => {
                    const colors = ['#25262b', '#868e96', '#fa5252', '#e64980', '#be4bdb', '#7950f2', '#4c6ef5', '#228be6', '#15aabf', '#12b886', '#40c057', '#82c91e', '#fab005', '#fd7e14']
                    shuffle(colors)
                    await setDoc(doc(db, status, email), {
                        name: name,
                        university: university,
                        degree: degree,
                        "graduation year": graduationYear,
                        "university year": universityYear,
                        description: description,
                        email: email,
                        password: password,
                        "avatar color": colors[0],
                        "avatar initial": name[0],
                    });
                    sessionStorage.setItem("name", name)
                    sessionStorage.setItem("email", email)
                    sessionStorage.setItem("id", email)
                    sessionStorage.setItem("password", password)
                    sessionStorage.setItem("degree", degree)
                    sessionStorage.setItem("graduation year", graduationYear.toString())
                    sessionStorage.setItem("university year", universityYear.toString())
                    sessionStorage.setItem("description", description)
                    sessionStorage.setItem("university", university)
                    sessionStorage.setItem("avatar color", colors[0])
                    sessionStorage.setItem("avatar initial", name[0])
                    sessionStorage.setItem("status", status)
                    navigate("/");
                })
                .catch((error) => {
                    if (error.message == "Firebase: Error (auth/invalid-email).") {
                        setEmailError("Invalid email.")
                        return
                    } else if (error.message == "Firebase: Password should be at least 6 characters (auth/weak-password).") {
                        setPasswordError("Password should be atleast 6 characters.")
                        return
                    } else if (error.message == "Firebase: Error (auth/email-already-in-use).") {
                        setEmailError("Email is already in use.")
                        return
                    } else {
                        alert(error.message)
                        return
                    }
                });

            /*sendSignInLinkToEmail(auth, email, actionCodeSettings)
            .then(() => {
                window.localStorage.setItem('emailForSignIn', email);
                console.log("yes")
            })*/

        }
    }

    const personalDetails = () => {
        if (status == "Student") {
            return (
                <>
                    <form onSubmit={submission} style={{ height: "100%", width: "100%" }}>
                        <Grid style={{ height: "100%", width: "100%", padding: "0px", margin: "0px" }}>
                            <Grid.Col md={6}>
                                <TextInput value={name} onChange={(event) => setName(event.currentTarget.value)} label="Name" placeholder="Make sure it's right" required></TextInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <NumberInput error={gradeError} hideControls value={grade} onChange={(val) => setGrade(val || 0)} label="Grade" placeholder="Your grade" required></NumberInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <NativeSelect value={board} onChange={(event) => setBoard(event.currentTarget.value)} data={['IGCSE', 'ICSE', 'AS', 'A2', 'ISC']} placeholder="Pick one" label="Board" required />
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <NativeSelect required value={section} onChange={(event) => setSection(event.currentTarget.value)} data={['None', 'A', 'B', 'C', 'D', 'E', 'F']} placeholder="Pick one" label="Section" />
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <NativeSelect required value={house} onChange={(event) => setHouse(event.currentTarget.value)} data={['Spring', 'Glacier', 'Lake', 'Oasis']} placeholder="Pick one" label="House" />
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <TextInput error={enrolmentNumberError} value={enrolmentNumber} onChange={(event) => setEnrolmentNumber(event.currentTarget.value)} label="Your enrolment number" placeholder="Its case sensitive" required></TextInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <TextInput type="email" error={emailError} value={email} onChange={(event) => setEmail(event.currentTarget.value)} label="Your email" placeholder="email" required></TextInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <PasswordInput error={passwordError} value={password} onChange={(event) => setPassword(event.currentTarget.value)} placeholder="Keep it unique" label="Password" required />
                            </Grid.Col>
                            <Grid.Col md={12}>
                                <Button type="submit" color="dark" fullWidth style={{ minHeight: "100%" }}>Register</Button>
                            </Grid.Col>
                        </Grid>
                    </form>
                </>
            )
        } else if (status == "Alumni") {
            return (
                <>
                    <form onSubmit={submission}>
                        <Grid style={{ height: "100%", width: "100%", padding: "0px", margin: "0px" }}>
                            <Grid.Col md={6}>
                                <TextInput value={name} onChange={(event) => setName(event.currentTarget.value)} label="Name" placeholder="Make sure it's right" required></TextInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <TextInput value={university} onChange={(event) => setUniversity(event.currentTarget.value)} label="University" placeholder="University you are currenty enrolled in" required></TextInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <TextInput value={degree} onChange={(event) => setDegree(event.currentTarget.value)} label="Degree" placeholder="Degree you are pursuing" required></TextInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <NumberInput hideControls error={graduationYearError} value={graduationYear} onChange={(val) => setGraduationYear(val || 0)} label="Graduation year" placeholder="Your graduation year" required></NumberInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <NumberInput hideControls error={universityYearError} value={universityYear} onChange={(val) => setUniversityYear(val || 0)} label="University year" placeholder="Current university year" required></NumberInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <TextInput error={emailError} type="email" value={email} onChange={(event) => setEmail(event.currentTarget.value)} label="Your email" placeholder="email" required></TextInput>
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <PasswordInput error={passwordError} value={password} onChange={(event) => setPassword(event.currentTarget.value)} placeholder="Keep it unique" label="Password" required />
                            </Grid.Col>
                            <Grid.Col md={6}>
                                <Textarea error={descriptionError} value={description} onChange={(event) => setDescription(event.currentTarget.value)} placeholder="Description" label="Describe yourself in at least 100 words" required />
                            </Grid.Col>
                            <Grid.Col md={12}>
                                <Button color="dark" type="submit" fullWidth style={{ minHeight: "100%" }}>Register</Button>
                            </Grid.Col>
                        </Grid>
                    </form>
                </>
            )
        }
    }

    return (
        <>
            {matches ? <HeaderNav /> : <DrawerNav />}
            <div style={{ height: `calc(100vh - 60px)`, margin: "0px", padding: "0px" }}>
                <Grid style={{ margin: "0px", padding: "0px", height: "100%" }}>
                    {matches2 ? <Grid.Col md={1} sm={0} xs={0}></Grid.Col> : <></>}
                    <Grid.Col md={6} sm={12} xs={12} style={{ height: "100%" }}>
                        <Center style={{ height: "100%", width: "100%" }}>
                            <Grid style={{ margin: "0px", padding: "0px", width: "100%", maxHeight: "100%" }}>
                                <Grid.Col md={12} style={{ padding: "0px 25px 0px 25px" }}>
                                    <Divider my="xs" label="Step 1" labelPosition="center" />
                                    <NativeSelect value={status} onChange={(event) => setStatus(event.currentTarget.value)} data={['Student', 'Alumni']} placeholder="Pick one" label="Your status" required />
                                </Grid.Col>
                                <Grid.Col md={12} style={{ padding: "0px 25px 0px 25px" }}>
                                    <Divider my="xs" label="Step 2" labelPosition="center" />
                                    {personalDetails()}
                                </Grid.Col>
                            </Grid>
                        </Center>
                    </Grid.Col>
                    {matches2 ? <Grid.Col md={1} sm={0} xs={0}></Grid.Col> : <></>}
                    {matches2 ?
                        <Grid.Col md={3} style={{ height: "100%", backgroundImage: `url('https://images.unsplash.com/photo-1658495679244-2da9259647ef?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1332&q=80')`, backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center center" }}>
                        </Grid.Col> : <></>}
                    {matches2 ? <Grid.Col md={1} sm={0} xs={0}></Grid.Col> : <></>}
                </Grid>
            </div>

        </>
    )
}

export default Register