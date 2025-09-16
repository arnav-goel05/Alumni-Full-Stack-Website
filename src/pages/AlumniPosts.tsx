import { Accordion, Anchor, Avatar, Button, Card, Center, Collapse, createStyles, Grid, Group, Image, Modal, Radio, ScrollArea, Stack, Text, Textarea, useMantineTheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import DrawerNav from "../components/drawerNav";
import HeaderNav from "../components/headerNav";
import { useEffect, useRef, useState } from "react";
import { Carousel } from '@mantine/carousel';
import { db } from "../firebase-config";
import { arrayUnion, increment, collection, query, where, getDocs, doc, updateDoc, orderBy } from "firebase/firestore";

interface PostData {
  id: string;
  title: string;
  description: string;
  image?: string;
  commentsCount: number;
  commentsContent: CommentData[];
  "author avatar color": string;
  "author avatar initial": string;
  "sub topic": string;
}

interface CommentData {
  "author id": string;
  message: string;
  "author avatar initial": string;
  "author avatar color": string;
  "author name": string;
}

interface AlumniData {
  id: string;
  name: string;
  university: string;
  degree: string;
  description: string;
  "university year"?: string;
  "graduation year"?: string;
}

const AlumniPosts = () => {

    const useStyles = createStyles({
        postTitle: {
            fontSize: "2.5vw",
            '@media (max-width: 550px)': {
                fontSize: "4vw"
            },
            '@media (max-width: 400px)': {
                fontSize: "5vw"
            },

        },
        postDescription: {
            fontSize: "2.3vw",
            '@media (max-width: 550px)': {
                fontSize: "3.7vw"
            },
            '@media (max-width: 400px)': {
                fontSize: "4.4vw"
            },
        }
    })

    const matches = useMediaQuery('(min-width: 1120px)');
    const matches2 = useMediaQuery('(min-width: 1000px)');
    const [height1, setHeight1] = useState(0)
    const ref1 = useRef(null)
    const [height2, setHeight2] = useState(0)
    const ref2 = useRef(null)
    const theme = useMantineTheme();
    const [opened, setOpened] = useState(false);
    const [opened2, setOpened2] = useState(false);
    const { classes } = useStyles();
    const [posts, setPosts] = useState<PostData[]>([]);
    const [comment, setComment] = useState('');
    const [filterValue, setFilterValue] = useState<string>('');
    const [alumni, setAlumni] = useState<AlumniData[]>([]);
    const [opened4, setOpened4] = useState(false);

    useEffect(() => {
        const fetchPosts = async () => {
            const q = query(collection(db, "Posts"), orderBy("timestamp", "desc"));
            const data = await getDocs(q);
            setPosts(data.docs.map((doc) => ({ ...doc.data(), id: doc.id } as PostData)));
        };
        const fetchAlumni = async () => {
            const data = await getDocs(collection(db, "Alumni"));
            setAlumni(data.docs.map((doc) => ({ ...doc.data(), id: doc.id } as AlumniData)));
        };
        fetchAlumni()
        fetchPosts()
        checkUser()
        // @ts-ignore
        setHeight1(ref1.current.clientHeight)
        // @ts-ignore
        setHeight2(ref2.current.clientHeight)
    }, [])

    const commentSubmission = async (e: React.FormEvent) => {
        e.preventDefault();
        const currentPost = sessionStorage.getItem("current post");
        if (!currentPost) return;
        
        const postRef = doc(db, "Posts", currentPost);
        await updateDoc(postRef, {
            commentsCount: increment(1),
            commentsContent: arrayUnion({ 
                "author id": sessionStorage.getItem("id"), 
                message: JSON.stringify(comment), 
                "author avatar initial": sessionStorage.getItem("avatar initial"), 
                "author avatar color": sessionStorage.getItem("avatar color"), 
                "author name": sessionStorage.getItem("name") 
            }),
        });
        window.location.reload();
    };

    const comments = (data: PostData) => {
        if (data.commentsCount > 0) {
            return (
                data.commentsContent.map((data) => {
                    return (
                        <Stack spacing={5} style={{ marginBottom: "20px" }}>
                            <Group>
                            <Avatar styles={{ placeholder: { backgroundColor: `${data["author avatar color"]}`, color: "white" } }}>{data["author avatar initial"]}</Avatar>
                                <Text style={{ fontSize: "1.1vw" }}>{data["author name"]}</Text>
                            </Group>
                            <span style={{whiteSpace:"pre-line"}}><Text style={{ fontSize: "1.1vw"}}>{JSON.parse(data.message)}</Text></span>
                        </Stack>
                    )
                })
            )
        } else {
            return (
                <Center style={{ height: "50px" }}>
                    <Text style={{ fontSize: "1.1vw" }}>None yet. Add one now.</Text>
                </Center>
            )
        }
    }

    const checkUser = () => {
        if (sessionStorage.getItem("id") === null) {
            setOpened4(true);
        }
    };


    const comments2 = (data: any) => {
        if (data.commentsCount > 0) {
            return (
                data.commentsContent.map((comment: any) => {
                    return (
                        <Stack spacing={5} style={{ marginBottom: "20px" }}>
                            <Group>
                            <Avatar styles={{ placeholder: { backgroundColor: `${comment["author avatar color"]}`, color: "white" } }}>{comment["author avatar initial"]}</Avatar>
                                <Text className={classes.postDescription}>{comment["author name"]}</Text>
                            </Group>
                            <Text className={classes.postDescription}>{comment.message}</Text>
                        </Stack>
                    );
                })
            );
        } else {
            return (
                <Center style={{ height: "50px" }}>
                    <Text className={classes.postDescription}>None yet. Add one now.</Text>
                </Center>
            );
        }
    }

    const postsImage = (data: any) => {
        if (data != null) {
            return (
                <Image height={height2 * 0.75} style={{ backgroundColor: "black" }} fit="contain" src={data} alt="Without placeholder" />
            )
        }
    }

    const filterPosts = async () => {
        if (filterValue !== '') {
            const q = query(collection(db, "Posts"), where("sub topic", "==", filterValue));
            const data = await getDocs(q);
            setPosts(data.docs.map((doc) => ({ ...doc.data(), id: doc.id } as PostData)));
        }
    };

    function Childcomponent({ item }: { item: any }) {
        const [opened3, setOpened3] = useState(false)
        return (
            <div>
                <Group position="apart" style={{ padding: "5px 0px 4px 0px" }}>
                    <Group>
                    <Avatar styles={{ placeholder: { backgroundColor: `${item["author avatar color"]}`, color: "white" } }}>{item["author avatar initial"]}</Avatar>
                        <Text style={{ fontSize: "1.3vw" }}>{item.title}</Text>
                    </Group>
                    <Group>
                        <Button color="dark" onClick={() => { setOpened2(true); sessionStorage.setItem("current post", item.id); sessionStorage.setItem("comment count", item.commentsCount) }}>Add a comment</Button>
                    </Group>
                </Group>
                {postsImage(item.image)}
                {postsDescription(item.image, item.description)}
                <Button variant="subtle" style={{ padding: "0px", fontSize: "1.1vw", marginBottom: "5px" }} onClick={() => setOpened3((o) => !o)}>{item.commentsCount} comments</Button>
                <Collapse in={opened3}>
                    {comments(item)}
                </Collapse>
            </div>)
    }

    function Childcomponent2({ item }: { item: any }) {
        const [opened3, setOpened3] = useState(false)
        return (
            <div style={{ padding: "0px 10px 0px 10px" }}>
                <Group position="apart" style={{ padding: "5px 0px 4px 0px" }}>
                    <Group>
                        <Avatar styles={{ placeholder: { backgroundColor: `${item["author avatar color"]}`, color: "white" } }}>{item["author avatar initial"]}</Avatar>
                        <Text className={classes.postTitle}>{item.title}</Text>
                    </Group>
                    <Group>
                        <Button color="dark" onClick={() => { setOpened2(true); sessionStorage.setItem("current post", item.id); sessionStorage.setItem("comment count", item.commentsCount) }}>Add a comment</Button>
                    </Group>
                </Group>
                {postsImage(item.image)}
                {postsDescription2(item.image, item.description)}
                <Button variant="subtle" className={classes.postDescription} style={{ padding: "0px", marginBottom: "5px" }} onClick={() => setOpened3((o) => !o)}>{item.commentsCount} comments</Button>
                <Collapse in={opened3}>
                    {comments2(item)}
                </Collapse>
            </div>)
    }

    const postsDescription = (image: any, description: any) => {
        if (image != null) {
            return (
                <Text style={{ fontSize: "1.1vw", padding: "5px 0px 5px 0px" }}>{description}</Text>
            )
        } else {
            return (
                <Text style={{ fontSize: "1.1vw", padding: "25px 0px 25px 0px" }}>{description}</Text>
            )
        }
    }

    const postsDescription2 = (image: any, description: any) => {
        if (image != null) {
            return (
                <Text className={classes.postDescription} style={{ padding: "5px 0px 5px 0px" }}>{description}</Text>
            )
        } else {
            return (
                <Text className={classes.postDescription} style={{ padding: "25px 0px 25px 0px" }}>{description}</Text>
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

            <Modal centered opened={opened2} onClose={() => setOpened2(false)} title="Add a comment">
                <form onSubmit={commentSubmission}>
                    <Textarea  value={comment} onChange={(event) => setComment(event.currentTarget.value)} label="Message" placeholder="Make sure it's accurate" required></Textarea>
                    <Button type="submit" color="dark" style={{ marginTop: "10px" }} fullWidth>Post</Button>
                </form>
            </Modal>

            {matches ? <HeaderNav /> : <DrawerNav />}
            {matches2 ?
                <>
                    <Grid style={{ margin: "0px" }}>
                        <Grid.Col span={3} style={{ height: `calc(100vh - 60px)`, backgroundColor: "#f5f5f5" }}>
                            <div ref={ref1} style={{ height: "100%" }}>
                                <ScrollArea styles={{ scrollbar: { display: 'none' } }} style={{ height: height1 }}>
                                    <Text style={{ fontSize: "2vw" }} align="center">Filter by</Text>
                                    <div style={{ paddingTop: "10px" }}>
                                        <Accordion radius="xs" defaultValue="customization">
                                            <Accordion.Item value="studies">
                                                <Accordion.Control>Universities and Studies</Accordion.Control>
                                                <Accordion.Panel>
                                                    <Radio.Group value={filterValue} onChange={setFilterValue}>
                                                        <Radio value="A-Levels" label="A-Levels" />
                                                        <Radio value="ISC" label="ISC" />
                                                        <Radio value="Europe" label="Europe" />
                                                        <Radio value="Asia" label="Asia" />
                                                        <Radio value="North America" label="North America" />
                                                        <Radio value="Australia" label="Australia" />
                                                        <Radio value="Others in universities and studies" label="Others" />
                                                    </Radio.Group>
                                                </Accordion.Panel>
                                            </Accordion.Item>
                                            <Accordion.Item value="extra-curriculars">
                                                <Accordion.Control>Extra-curriculars</Accordion.Control>
                                                <Accordion.Panel>
                                                    <Radio.Group value={filterValue} onChange={setFilterValue}>
                                                        <Radio value="Science" label="Science" />
                                                        <Radio value="Computers" label="Computers" />
                                                        <Radio value="Arts" label="Arts" />
                                                        <Radio value="Mathematics" label="Mathematics" />
                                                        <Radio value="Economics and business" label="Economics and business" />
                                                        <Radio value="Others in extra-curriculars" label="Others" />
                                                    </Radio.Group>
                                                </Accordion.Panel>
                                            </Accordion.Item>
                                            <Accordion.Item value="life advice">
                                                <Accordion.Control>Real life advice</Accordion.Control>
                                                <Accordion.Panel>
                                                    <Radio.Group value={filterValue} onChange={setFilterValue}>
                                                        <Radio value="Life at university" label="Life at university" />
                                                        <Radio value="National service" label="National service" />
                                                        <Radio value="Socialising" label="Socialising" />
                                                        <Radio value="Money" label="Money" />
                                                        <Radio value="Others in real life advice" label="Others" />
                                                    </Radio.Group>
                                                </Accordion.Panel>
                                            </Accordion.Item>
                                        </Accordion>
                                        <Text style={{ padding: "20px" }}>Selected topic : {filterValue}</Text>
                                        <Button fullWidth style={{ marginTop: "10px" }} onClick={() => { filterPosts() }}>Search</Button>
                                        <Button fullWidth color="dark" style={{ marginTop: "10px" }} onClick={() => { setFilterValue(''); window.location.reload(); }}>Clear filter</Button>
                                    </div>
                                </ScrollArea>
                            </div>
                        </Grid.Col>
                        <Grid.Col style={{ height: `calc(100vh - 60px)`, margin: "0px" }} span={6} ref={ref2}>
                            <ScrollArea style={{ height: "100%" }} styles={{ scrollbar: { display: 'none' } }}>
                                <Anchor href="/create-post" underline={false} style={{ color: "black" }}>
                                    <Center style={{ height: "100px", border: "1px solid black", borderRadius: "10px", marginBottom: "10px" }}>
                                        <Text style={{ fontSize: "1.5vw" }}>Ask a question!</Text>
                                    </Center>
                                </Anchor>
                                {posts.map((item) => (
                                    <div key={item.id} style={{ padding: "0px 0px 40px 0px" }}>
                                        <Childcomponent item={item} />
                                    </div>
                                ))}

                            </ScrollArea>
                        </Grid.Col>
                        <Grid.Col span={3} style={{ height: `calc(100vh - 60px)` }}>
                            <Center style={{ height: "50px", backgroundColor: "#0c0c0d", marginBottom: "10px" }}>
                                <Text style={{ color: "white" }}>Meet our alumni!</Text>
                            </Center>
                            <Carousel sx={{ width: "100%", height: `calc(100vh - 128px)` }} orientation="vertical" align="start" slideGap="xs" controlsOffset="xs" dragFree withControls={true} slideSize="70%" >
                                {alumni.map((data) => {
                                    return (
                                        <Carousel.Slide>
                                            <Card p="lg" style={{ border: "1px solid black" }}>
                                                <Card.Section style={{ height: "auto" }}>
                                                    <Stack justify="flex-end" style={{ padding: "10px" }} spacing={5}>
                                                        <Text weight={500} size="lg" style={{ color: "black" }}>{data.name}</Text>
                                                        <Text>University: {data.university}</Text>
                                                        <Text>Degree: {data.degree}</Text>
                                                        <Text>University year: {data["university year"]}</Text>
                                                        <Text>Graduation year: {data["graduation year"]}</Text>
                                                        <Text size="sm" style={{ color: "black" }}>
                                                            {data.description}
                                                        </Text>
                                                    </Stack>
                                                </Card.Section>
                                            </Card>
                                        </Carousel.Slide>
                                    )
                                })}
                            </Carousel>
                        </Grid.Col>
                    </Grid>
                </>
                :
                <>
                    <Modal
                        opened={opened}
                        onClose={() => setOpened(false)}
                        withCloseButton={false}
                        centered
                        overlayOpacity={0.55}
                        overlayBlur={3}
                    >
                        <Text>Universities and Studies</Text>
                        <Group style={{ padding: "10px 0px 10px 0px" }}>
                            <Radio.Group value={filterValue} onChange={setFilterValue}>
                                <Radio value="A-Levels" label="A-Levels" />
                                <Radio value="ISC" label="ISC" />
                                <Radio value="Europe" label="Europe" />
                                <Radio value="Asia" label="Asia" />
                                <Radio value="North America" label="North America" />
                                <Radio value="Australia" label="Australia" />
                                <Radio value="Others in universities and studies" label="Others" />
                            </Radio.Group>
                        </Group>
                        <Text>Extra-curriculars</Text>
                        <Group style={{ padding: "10px 0px 10px 0px" }}>
                            <Radio.Group value={filterValue} onChange={setFilterValue}>
                                <Radio value="Science" label="Science" />
                                <Radio value="Computers" label="Computers" />
                                <Radio value="Arts" label="Arts" />
                                <Radio value="Mathematics" label="Mathematics" />
                                <Radio value="Economics and business" label="Economics and business" />
                                <Radio value="Others in extra-curriculars" label="Others" />
                            </Radio.Group>
                        </Group>
                        <Text>Real life advice</Text>
                        <Group style={{ padding: "10px 0px 10px 0px" }}>
                            <Radio.Group value={filterValue} onChange={setFilterValue}>
                                <Radio value="Life at university" label="Life at university" />
                                <Radio value="National service" label="National service" />
                                <Radio value="Socialising" label="Socialising" />
                                <Radio value="Money" label="Money" />
                                <Radio value="Others in real life advice" label="Others" />
                            </Radio.Group>
                        </Group>
                        <Button fullWidth style={{ marginTop: "10px" }} onClick={() => { filterPosts(); setOpened(false) }}>Search</Button>
                        <Button fullWidth color="dark" style={{ marginTop: "10px" }} onClick={() => { setFilterValue(''); window.location.reload(); }}>Clear filter</Button>
                    </Modal>



                    <div style={{ backgroundColor: "#f5f5f5", padding: "20px" }} ref={ref1}>
                        <Group position="apart">
                            <Group>
                                <Text onClick={() => { setOpened(true) }}>Filter</Text>
                            </Group>
                            <Group>
                                <Anchor href="/create-post" underline={false}>
                                    <Button>Ask a question</Button>
                                </Anchor>
                            </Group>
                        </Group>
                    </div>
                    <Anchor href="/alumni" underline={false}>
                        <Center style={{ height: "50px", backgroundColor: "#0c0c0d" }}>
                            <Text style={{ color: "white" }}>Meet our alumni!</Text>
                        </Center>
                    </Anchor>
                    <div style={{ height: `calc(100vh - 196px)`, marginTop: "10px" }} ref={ref2}>
                        <ScrollArea style={{ height: "100%" }} styles={{ scrollbar: { display: 'none' } }}>
                            {posts.map((item) => (
                                <div key={item.id} style={{ padding: "0px 0px 40px 0px" }}>
                                    <Childcomponent2 item={item} />
                                </div>
                            ))}
                        </ScrollArea>
                    </div>
                </>
            }
        </>
    )
}

export default AlumniPosts