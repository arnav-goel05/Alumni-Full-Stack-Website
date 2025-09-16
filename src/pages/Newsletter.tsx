import { useMediaQuery } from "@mantine/hooks";
import DrawerNav from "../components/drawerNav";
import HeaderNav from "../components/headerNav";
import { db } from "../firebase-config";
import { useEffect, useState } from "react";
import { Anchor, Badge, Button, Card, Grid, Group, Text } from "@mantine/core";
import { collection, query, getDocs, orderBy, limit } from "firebase/firestore";

const Newsletter = () => {
    const matches = useMediaQuery('(min-width: 1120px)');
    const matches2 = useMediaQuery('(min-width:400px)')
    const [newsletter, setNewsletter] = useState<any[]>([])

    const fetchNewsletters = async (size: number) => {
        const q = query(collection(db, "Newsletter"), orderBy("date published", "desc"), limit(size))
        const data = await getDocs(q);
        setNewsletter(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })))
    }

    const displayButton = () => {
        if (newsletter.length === 34) {
            return null;
        } else {
            return (
                <Button 
                    onClick={() => { fetchNewsletters(newsletter.length + 3) }} 
                    style={{ marginTop: "20px" }} 
                    variant="filled" 
                    fullWidth 
                    color='dark'
                >
                    Load more
                </Button>
            )
        }
    }

    const NewsletterCard = ({ data }: { data: any }) => (
        <Grid.Col md={4} sm={6} key={data.id}>
            <Card shadow="sm" p="lg" radius={0}>
                <Card.Section style={{ overflow: "hidden" }}>
                    <iframe 
                        src={`${data.url}#toolbar=0`} 
                        style={{ border: "none", overflow: "hidden" }} 
                        scrolling="no" 
                        width="100%" 
                        height="450px"
                        title={`Newsletter: ${data.name}`}
                    />
                </Card.Section>

                <Group position="apart" mt="md" mb="xs">
                    <Text weight={500}>{data.name}</Text>
                    <Badge color="green" variant="light">
                        Issue: {data.issue}
                    </Badge>
                </Group>

                <Text size="sm" color="dimmed">
                    Date published: {data["data mentioned"]}
                </Text>
                <Anchor component="a" target="_blank" href={data.url} underline={false}>
                    <Button variant="light" color="blue" fullWidth mt="md" radius="md">
                        View the newsletter
                    </Button>
                </Anchor>
            </Card>
        </Grid.Col>
    );

    useEffect(() => {
        fetchNewsletters(3)
    }, [])

    return (
        <>
            {matches ? <HeaderNav /> : <DrawerNav />}
            <div style={{ padding: matches2 ? "40px" : "20px" }}>
                <Grid style={{ margin: "0px", height: "100%", padding: "0px", width: "100%" }}>
                    {newsletter.map((data) => (
                        <NewsletterCard key={data.id} data={data} />
                    ))}
                    {displayButton()}
                </Grid>
            </div>
        </>
    )
}

export default Newsletter