import { Button, Card, CardSection, Center, Grid, Group, Menu, Text, Title, useMantineTheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import DrawerNav from "../components/drawerNav";
import HeaderNav from "../components/headerNav";
import { IconCaretDown } from '@tabler/icons';
import { useEffect, useRef, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase-config";

let allEvents = [
    { name: "Event 1", progress: "upcoming", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit, id adipisci aperiam quis, corrupti, nam assumenda dolore soluta incidunt molestias maxime ullam maiores sint ipsa? Quam aliquam veniam non veritatis?" },
    { name: "Event 2", progress: "upcoming", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit, id adipisci aperiam quis, corrupti, nam assumenda dolore soluta incidunt molestias maxime ullam maiores sint ipsa? Quam aliquam veniam non veritatis?" },
    { name: "Event 3", progress: "ongoing", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit, id adipisci aperiam quis, corrupti, nam assumenda dolore soluta incidunt molestias maxime ullam maiores sint ipsa? Quam aliquam veniam non veritatis?" },
    { name: "Event 4", progress: "ongoing", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit, id adipisci aperiam quis, corrupti, nam assumenda dolore soluta incidunt molestias maxime ullam maiores sint ipsa? Quam aliquam veniam non veritatis?" },
    { name: "Event 5", progress: "completed", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit, id adipisci aperiam quis, corrupti, nam assumenda dolore soluta incidunt molestias maxime ullam maiores sint ipsa? Quam aliquam veniam non veritatis?" },
]

const StudentCouncilAndHouseEvents = () => {
    const matches = useMediaQuery('(min-width: 1120px)');
    const matches2 = useMediaQuery('(min-width: 860px)');
    const theme = useMantineTheme();
    const [housepoints, sethousepoints] = useState([])

    const housepointsData = async () => {
        const data = await getDocs(collection(db, "House points"));
        // @ts-ignore
        sethousepoints(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })))
    }

    useEffect(() => {
        housepointsData()
    }, [])

    return (
        <>
            {matches ? <HeaderNav /> : <DrawerNav />}
            {matches2 ?
                <>
                    <div style={{ height: `calc(100vh - 60px)`, backgroundImage: `url("https://images.unsplash.com/photo-1549057446-9f5c6ac91a04?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1334&q=80")`, backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center center", padding: "0px 10px 0px 10px" }}>
                        <Group position="apart">
                            <Menu trigger="hover" openDelay={100} closeDelay={100} shadow="md" width={200}>
                                <Menu.Target>
                                    <Button leftIcon={<IconCaretDown />} size="md" variant="default" style={{ margin: "20px 0px 0px 5px" }}>House Points</Button>
                                </Menu.Target>
                                <Menu.Dropdown>
                                    {housepoints.map((data) => {
                                        return (

                                            <Menu.Item><Group position="apart">
                                                <Text>{data["id"]}</Text>
                                                <Text>{data["Total"]}</Text>
                                            </Group></Menu.Item>
                                        )
                                    })}
                                </Menu.Dropdown>
                            </Menu>
                            <Group>
                                <Menu trigger="hover" openDelay={100} closeDelay={100} shadow="md" width={200}>
                                    <Menu.Target>
                                        <Button leftIcon={<IconCaretDown />} size="md" variant="default" style={{ margin: "20px 0px 0px 20px" }}>Ongoing Event Details</Button>
                                    </Menu.Target>
                                    <Menu.Dropdown>
                                        <Text style={{ padding: "10px" }}>No event is currently taking place. Check back later for more details.</Text>
                                    </Menu.Dropdown>
                                </Menu>
                                
                            </Group>
                        </Group>
                        <Center style={{ height: "80%" }}>
                            <Grid grow style={{ height: "auto", width: "100%" }}>
                                <Grid.Col span={12}>
                                    <Center style={{ height: "100%" }}>
                                        <Title style={{ color: "white", fontSize: "8vw" }}>STUDENT COUNCIL</Title>
                                    </Center>
                                </Grid.Col>
                                <Grid.Col span={12}>
                                    <Center style={{ height: "100%" }}>
                                        <Title style={{ color: "white", fontSize: "8vw" }}>AND HOUSE EVENTS</Title>
                                    </Center>
                                </Grid.Col>
                            </Grid>
                        </Center>
                    </div>
                    {/*<div>
                        <Grid style={{margin:"0px",paddingTop:"10px"}}>
                            <Grid.Col xs={12} sm={6} md={4}>
                                <Card shadow="sm" p="lg">
                                    <Card.Section style={{height:"200px",backgroundImage:`url("https://images.unsplash.com/photo-1528819622765-d6bcf132f793?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80")`,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:"center center"}}>
                                    </Card.Section>
                                    <Group position="apart" style={{ marginBottom: 5, marginTop: theme.spacing.sm }}>
                                        <Text weight={500}>Interhouse chess competition (10 - 12)</Text>
                                        <Badge color="red" variant="light">
                                            Date
                                        </Badge>
                                    </Group>
                                        <Progress style={{marginTop:"15px"}} size="xl" sections={[ { value: 14.3, color: 'red',label : '40' },{ value: 35.7, color: 'blue', label : '100' },{ value: 21.4, color: 'green', label : '60' },{ value: 28.6, color: 'yellow', label: '80' }]}/>
                                        <Text lineClamp={2} style={{marginTop:"15px"}} size="sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem at, praesentium itaque voluptatem deleniti omnis eius, eveniet accusantium expedita esse quas. Labore vitae consequatur consectetur officiis consequuntur porro autem beatae.</Text>
                                        <Button variant="light" color="blue" fullWidth style={{ marginTop: 14 }}>
                                            View event
                                        </Button>
                                </Card>
                            </Grid.Col>
                            {allEvents.map((content) => {
                                if (content.progress == "upcoming") {
                                    return (
                                        <Grid.Col xs={12} sm={6} md={4}>
                                        <Card shadow="sm" p="lg">
                                            <Card.Section style={{height:"200px",backgroundImage:`url("https://images.unsplash.com/photo-1414438992182-69e404046f80?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1300&q=80")`,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:"center center"}}>
                                            </Card.Section>
                                            <Group position="apart" style={{ marginBottom: 5, marginTop: theme.spacing.sm }}>
                                                <Text weight={500}>{content.name}</Text>
                                                <Badge color="green" variant="light">
                                                    {content.progress}
                                                </Badge>
                                            </Group>
                                            <Text size="sm">
                                                {content.description}
                                            </Text>
                                            <Button variant="light" color="blue" fullWidth style={{ marginTop: 14 }}>
                                                Register Now
                                            </Button>
                                        </Card>
                                    </Grid.Col>
                                    )
                                } else if (content.progress == "ongoing") {
                                return (
                                    <Grid.Col xs={12} sm={6} md={4}>
                                        <Card shadow="sm" p="lg">
                                            <Card.Section style={{height:"200px",backgroundImage:`url("https://images.unsplash.com/photo-1414438992182-69e404046f80?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1300&q=80")`,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:"center center"}}>
                                            </Card.Section>
                                            <Group position="apart" style={{ marginBottom: 5, marginTop: theme.spacing.sm }}>
                                                <Text weight={500}>{content.name}</Text>
                                                <Badge color="yellow" variant="light">
                                                    {content.progress}
                                                </Badge>
                                            </Group>
                                            <Text size="sm">
                                                {content.description}
                                            </Text>
                                            <Button variant="light" color="blue" fullWidth style={{ marginTop: 14 }}>
                                                View Event
                                            </Button>
                                        </Card>
                                    </Grid.Col>
                                )} else if (content.progress == "completed") {
                                    return (
                                        <Grid.Col xs={12} sm={6} md={4}>
                                        <Card shadow="sm" p="lg">
                                            <Card.Section style={{height:"200px",backgroundImage:`url("https://images.unsplash.com/photo-1414438992182-69e404046f80?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1300&q=80")`,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:"center center"}}>
                                            </Card.Section>
                                            <Group position="apart" style={{ marginBottom: 5, marginTop: theme.spacing.sm }}>
                                                <Text weight={500}>{content.name}</Text>
                                                <Badge color="red" variant="light">
                                                    {content.progress}
                                                </Badge>
                                            </Group>
                                            <Text size="sm">
                                                {content.description}
                                            </Text>
                                            <Button variant="light" color="blue" fullWidth style={{ marginTop: 14 }}>
                                                View Event
                                            </Button>
                                        </Card>
                                    </Grid.Col> 
                                    )
                                }
                            })} 
                        </Grid>
                    </div>*/}
                    <Center style={{ height: "60vh" }}>
                        <Text style={{ color: "lightgrey", fontSize: "3vw", padding: "50px" }}>There are no available events to register for at the moment.</Text>
                    </Center>
                </>
                :
                <>
                    <div style={{ height: `calc(100vh - 60px)`, backgroundImage: `url("https://images.unsplash.com/photo-1549057446-9f5c6ac91a04?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1334&q=80")`, backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center center", padding: "0px 10px 0px 10px" }}>
                        <Group position="apart">
                            <Menu openDelay={100} closeDelay={100} shadow="md" width={200}>
                                <Menu.Target>
                                    <Button leftIcon={<IconCaretDown />} size="md" variant="default" style={{ margin: "20px 0px 0px 5px" }}>Points</Button>
                                </Menu.Target>
                                <Menu.Dropdown>
                                    {housepoints.map((data) => {
                                        return (
                                            <Menu.Item><Group position="apart">
                                                <Text>{data["id"]}</Text>
                                                <Text>{data["Total"]}</Text>
                                            </Group></Menu.Item>
                                        )
                                    })}
                                </Menu.Dropdown>
                            </Menu>
                            <Group>
                                <Menu openDelay={100} closeDelay={100} shadow="md" width={200}>
                                    <Menu.Target>
                                        <Button leftIcon={<IconCaretDown />} size="md" variant="default" style={{ margin: "20px 0px 0px 20px" }}>Events</Button>
                                    </Menu.Target>
                                    <Menu.Dropdown>
                                        <Text style={{ padding: "10px" }}>No event is currently taking place. Check back later for more details.</Text>
                                    </Menu.Dropdown>
                                </Menu>
                            </Group>
                        </Group>
                        <Center style={{ height: "80%" }}>
                            <Grid grow style={{ height: "auto", width: "100%" }}>
                                <Grid.Col span={12}>
                                    <Center style={{ height: "100%" }}>
                                        <Title style={{ color: "white", fontSize: "9vw" }}>STUDENT COUNCIL</Title>
                                    </Center>
                                </Grid.Col>
                                <Grid.Col span={12}>
                                    <Center style={{ height: "100%" }}>
                                        <Title style={{ color: "white", fontSize: "9vw" }}>AND HOUSE EVENTS</Title>
                                    </Center>
                                </Grid.Col>
                            </Grid>
                        </Center>
                    </div>
                    {/*<div>
                        <Grid style={{margin:"0px",paddingTop:"10px"}}>
                            {allEvents.map((content) => {
                                if (content.progress == "upcoming") {
                                    return (
                                        <Grid.Col xs={12} sm={6} md={4}>
                                        <Card shadow="sm" p="lg">
                                            <Card.Section style={{height:"200px",backgroundImage:`url("https://images.unsplash.com/photo-1414438992182-69e404046f80?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1300&q=80")`,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:"center center"}}>
                                            </Card.Section>
                                            <Group position="apart" style={{ marginBottom: 5, marginTop: theme.spacing.sm }}>
                                                <Text weight={500}>{content.name}</Text>
                                                <Badge color="green" variant="light">
                                                    {content.progress}
                                                </Badge>
                                            </Group>
                                            <Text size="sm">
                                                {content.description}
                                            </Text>
                                            <Button variant="light" color="blue" fullWidth style={{ marginTop: 14 }}>
                                                Register Now
                                            </Button>
                                        </Card>
                                    </Grid.Col>
                                    )
                                } else if (content.progress == "ongoing") {
                                return (
                                    <Grid.Col xs={12} sm={6} md={4}>
                                        <Card shadow="sm" p="lg">
                                            <Card.Section style={{height:"200px",backgroundImage:`url("https://images.unsplash.com/photo-1414438992182-69e404046f80?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1300&q=80")`,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:"center center"}}>
                                            </Card.Section>
                                            <Group position="apart" style={{ marginBottom: 5, marginTop: theme.spacing.sm }}>
                                                <Text weight={500}>{content.name}</Text>
                                                <Badge color="yellow" variant="light">
                                                    {content.progress}
                                                </Badge>
                                            </Group>
                                            <Text size="sm">
                                                {content.description}
                                            </Text>
                                            <Button variant="light" color="blue" fullWidth style={{ marginTop: 14 }}>
                                                View Event
                                            </Button>
                                        </Card>
                                    </Grid.Col>
                                )} else if (content.progress == "completed") {
                                    return (
                                        <Grid.Col xs={12} sm={6} md={4}>
                                        <Card shadow="sm" p="lg">
                                            <Card.Section style={{height:"200px",backgroundImage:`url("https://images.unsplash.com/photo-1414438992182-69e404046f80?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1300&q=80")`,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:"center center"}}>
                                            </Card.Section>
                                            <Group position="apart" style={{ marginBottom: 5, marginTop: theme.spacing.sm }}>
                                                <Text weight={500}>{content.name}</Text>
                                                <Badge color="red" variant="light">
                                                    {content.progress}
                                                </Badge>
                                            </Group>
                                            <Text size="sm">
                                                {content.description}
                                            </Text>
                                            <Button variant="light" color="blue" fullWidth style={{ marginTop: 14 }}>
                                                View Event
                                            </Button>
                                        </Card>
                                    </Grid.Col> 
                                    )
                                }
                            })} 
                        </Grid>
                    </div>*/}
                    <Center style={{ height: "60vh" }}>
                        <Text style={{ color: "lightgrey", fontSize: "5vw", padding: "50px" }}>There are no available events to register for at the moment.</Text>
                    </Center>
                </>
            }
        </>
    )
}

export default StudentCouncilAndHouseEvents