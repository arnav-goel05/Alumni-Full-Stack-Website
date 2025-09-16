import { Center, FileInput, Grid, NativeSelect, Textarea, TextInput, Text, Button, Modal, Anchor } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useEffect, useState } from "react";
import DrawerNav from "../components/drawerNav";
import HeaderNav from "../components/headerNav";
import { ref as storageRef, uploadBytesResumable, getDownloadURL } from "@firebase/storage";
import { db, storage } from "../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
    let navigate = useNavigate();
    const matches = useMediaQuery('(min-width: 1120px)');
    const matches2 = useMediaQuery('(min-width: 550px)');
    const [titlePost, setTitlePost] = useState('')
    const [descriptionPost, setDescriptionPost] = useState('')
    const [filePost, setFilePost] = useState<File | null>(null);
    const [topicPost, setTopicPost] = useState('')
    const [subTopicPost, setSubTopicPost] = useState('')
    const [opened4, setOpened4] = useState(false)

    const submission = (e: any) => {
        e.preventDefault()
        if (filePost === null) {
            updateDatabase(null)
        } else {
            uploadFiles(filePost)
        }
    }

    const checkUser = () => {
        if (sessionStorage.getItem("id") === null) {
            setOpened4(true);
        }
    };

    useEffect(() => {
        checkUser()
    })


    const uploadFiles = (file: any) => {
        if (!file) return
        const firebaseStorageRef = storageRef(storage, `Posts/${file.name}`)
        const uploadTask = uploadBytesResumable(firebaseStorageRef, file)
        uploadTask.on("state_changed", (snapshot) => {
            const prog = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
        }, (err) => console.log(err),
            () => {
                getDownloadURL(uploadTask.snapshot.ref)
                    .then(url => { updateDatabase(url) })
            })
    }

    const updateDatabase = async (url: any) => {
        const docRef = await addDoc(collection(db, "Posts"), {
            title: titlePost,
            description: descriptionPost,
            topic: topicPost,
            "sub topic": subTopicPost,
            image: url,
            commentsCount: 0,
            commentsContent: [],
            "author id": sessionStorage.getItem("id"),
            "author avatar color": sessionStorage.getItem("avatar color"),
            "author avatar initial": sessionStorage.getItem("avatar initial"),
            timestamp: serverTimestamp(),
        });
        navigate("/alumni-posts");

    }

    const subTopicSelect = () => {
        if (topicPost == "Universities and studies") {
            return (
                <NativeSelect value={subTopicPost} onChange={(event) => setSubTopicPost(event.currentTarget.value)} data={['A-Levels', 'ISC', 'Europe', 'Asia', 'North America', 'Australia', 'Others in universities and studies']} placeholder="Pick one" label="Select a sub topic" required />
            )
        } else if (topicPost == "Extra-curriculars") {
            return (
                <NativeSelect value={subTopicPost} onChange={(event) => setSubTopicPost(event.currentTarget.value)} data={['Science', 'Computers', 'Arts', 'Mathematics', 'Economics and business', 'Others in extra-curriculars']} placeholder="Pick one" label="Select a sub topic" required />
            )
        } else if (topicPost == "Real life advice") {
            return (
                <NativeSelect value={subTopicPost} onChange={(event) => setSubTopicPost(event.currentTarget.value)} data={['Life at university', 'National service', 'Socialising', 'Money', 'Others in real life advice']} placeholder="Pick one" label="Select a sub topic" required />
            )
        } else if (topicPost == "Others") {
            return (
                <TextInput value={subTopicPost} onChange={(event) => setSubTopicPost(event.currentTarget.value)} label="Key point your post is based on" placeholder="Keep it short" required></TextInput>
            )
        } else {
            return (
                <>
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
            {matches2 ?
                <div style={{ height: `calc(100vh - 60px)`, margin: "0px" }}>
                    <Center style={{ height: "100%", width: "100%" }}>
                        <Grid justify="center" align="center" style={{ width: "90%", margin: "0px" }}>
                            <Grid.Col span={6}>
                                <form onSubmit={submission}>
                                    <Grid justify="center" align="center" style={{ width: "100%", margin: "0px", padding: "0px" }}>
                                        <Grid.Col md={6}>
                                            <TextInput value={titlePost} onChange={(event) => setTitlePost(event.currentTarget.value)} label="Title of the post" placeholder="Keep it short" required></TextInput>
                                        </Grid.Col>
                                        <Grid.Col md={6}>
                                            <Textarea value={descriptionPost} onChange={(event) => setDescriptionPost(event.currentTarget.value)} placeholder="Description" label="Describe your post" required />
                                        </Grid.Col>
                                        <Grid.Col md={6}>
                                            <FileInput value={filePost} onChange={setFilePost} placeholder="Pick file" label="Attached image" />
                                        </Grid.Col>
                                        <Grid.Col md={6}>
                                            <NativeSelect value={topicPost} onChange={(event) => setTopicPost(event.currentTarget.value)} data={['Universities and studies', 'Extra-curriculars', 'Real life advice', 'Others']} placeholder="Pick one" label="Select a topic" required />
                                        </Grid.Col>
                                        <Grid.Col md={12}>
                                            {subTopicSelect()}
                                        </Grid.Col>
                                        <Grid.Col span={12}>
                                            <Button type="submit" color="dark" fullWidth>Post</Button>
                                        </Grid.Col>
                                    </Grid>
                                </form>
                            </Grid.Col>
                            <Grid.Col span={2}>

                            </Grid.Col>
                            <Grid.Col span={4} style={{ margin: "0px", padding: "0px" }}>
                                <Center style={{ height: `calc(100vh - 60px)`, backgroundImage: `url('https://images.unsplash.com/photo-1658661811623-53bf81d86eaf?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1332&q=80')`, backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center center" }}>
                                    <Text style={{ fontSize: "25px", color: "white", padding: "10px" }}>Thank you for posting content!</Text>
                                </Center>
                            </Grid.Col>
                        </Grid>
                    </Center>
                </div>
                :
                <div style={{ height: `calc(100vh - 60px)`, margin: "0px" }}>
                    <Center style={{ height: "100%", width: "100%" }}>
                        <Grid justify="center" align="center" style={{ width: "95%", margin: "0px" }}>
                            <Grid.Col span={12}>
                                <form onSubmit={submission}>
                                    <Grid justify="center" align="center" style={{ width: "100%", margin: "0px", padding: "0px" }}>
                                        <Grid.Col md={6}>
                                            <TextInput value={titlePost} onChange={(event) => setTitlePost(event.currentTarget.value)} label="Title of the post" placeholder="Keep it short" required></TextInput>
                                        </Grid.Col>
                                        <Grid.Col md={6}>
                                            <Textarea value={descriptionPost} onChange={(event) => setDescriptionPost(event.currentTarget.value)} placeholder="Description" label="Describe your post" required />
                                        </Grid.Col>
                                        <Grid.Col md={6}>
                                            <FileInput value={filePost} onChange={setFilePost} placeholder="Pick file" label="Attached image" />
                                        </Grid.Col>
                                        <Grid.Col md={6}>
                                            <NativeSelect value={topicPost} onChange={(event) => setTopicPost(event.currentTarget.value)} data={['Universities and studies', 'Extra-curriculars', 'Real life advice', 'Others']} placeholder="Pick one" label="Select a topic" required />
                                        </Grid.Col>
                                        <Grid.Col md={6}>
                                            {subTopicSelect()}
                                        </Grid.Col>
                                        <Grid.Col span={12}>
                                            <Button type="submit" color="dark" fullWidth>Post</Button>
                                        </Grid.Col>
                                    </Grid>
                                </form>
                            </Grid.Col>
                        </Grid>
                    </Center>
                </div>
            }
        </>
    )
}

export default CreatePost