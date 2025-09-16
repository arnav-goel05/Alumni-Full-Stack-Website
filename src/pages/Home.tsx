import { Anchor, Center, createStyles, Grid, Stack, Text, Title } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import DrawerNav from '../components/drawerNav';
import HeaderNav from '../components/headerNav';

const Home = () => {
    const matches = useMediaQuery('(min-width: 1120px)');

    const useStyles = createStyles({
        headingTitle : {
            fontSize:"15vw",
            '@media (max-width: 600px)': {
                fontSize:"17vw"
            },
        },
        headingSubTitle : {
            fontSize:"4vw",
            '@media (max-width: 600px)': {
                fontSize:"5vw"
            },
        },
        eventsTitle : {
            fontSize:"6vw",
            '@media (max-width: 400px)': {
                fontSize:"8vw"
            },
        },
        eventsContent: {
            fontSize:"1.5vw",
            '@media (max-width: 992px)': {
                fontSize:"2vw"
            },
            '@media (max-width: 660px)': {
                fontSize:"3vw"
            },
            '@media (max-width: 380px)': {
                fontSize:"4vw"
            },
        },
        alumniTitle: {
            fontSize:"6vw",
            '@media (max-width: 600px)': {
                fontSize:"9vw"
            },
        },
        newsletterTitle: {
            fontSize:"6vw",
            '@media (max-width: 600px)': {
                fontSize:"8vw"
            },
        }
    })

    const { classes } = useStyles();

    return (
        <>
            {matches ? <HeaderNav/> : <DrawerNav />}
            <div style={{height:`calc(100vh - 60px)`,backgroundImage:`url("https://images.unsplash.com/photo-1622737133809-d95047b9e673?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1332&q=80")`,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:"center center"}}>
                <Center style={{height:"100%"}}>
                    <Stack style={{margin:"0px 0px 0px 20px"}}>
                        <Title style={{ color:"white"}} className={classes.headingTitle}>DIPSITES</Title>
                        <Text style={{color:"white",padding:"0px 0px 20px 10px"}} className={classes.headingSubTitle}>It's Not Just A Website.<br/>It's Your Future.</Text>
                    </Stack>
                </Center>
            </div>
            <Text style={{backgroundColor:"#31302f",color:"#f8eee1"}} align="center">SOMETHING AMAZING IS ABOUT TO HAPPEN</Text>
            <Anchor href="/studentcouncil-house-events" underline={false}> 
                <div style={{backgroundColor:'#f8eee1',padding:"20px 26px 20px 26px",height:"auto"}}>
                    <Center style={{height:"100%"}}>
                        <Stack>
                            <Title style={{color:"black"}} className={classes.eventsTitle}>Events</Title>
                            <Grid style={{margin:"0px",padding:"0px"}}>
                                <Grid.Col md={12} style={{padding:"0px"}}>
                                    <Center style={{height:"100%"}}>
                                        <Text className={classes.eventsContent} style={{color:"black"}}>Lorem Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure quia debitis nulla quibusdam a id sunt voluptates dolorem optio incidunt mollitia expedita quos autem eligendi, error perferendis officia molestiae aliquam. Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, nobis molestias modi sit eligendi odio aut sunt deserunt iusto nemo cupiditate, accusamus similique animi officiis ex iste neque ratione tempora!</Text>
                                    </Center>
                                </Grid.Col>
                            </Grid>
                        </Stack>
                    </Center>
                </div>
            </Anchor>
            <Text style={{backgroundColor:"#fbb04c",color:"white"}} align="center">BREAK THE ILLUSION - FIND CLARITY</Text>
            <Anchor href="/alumni-posts" underline={false}>
                <Center style={{backgroundImage:`url("https://images.unsplash.com/20/cambridge.JPG?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1147&q=80")`,backgroundRepeat:"no-repeat no-repeat",backgroundSize:"cover",height:"400px",backgroundPosition: "center center"}}>
                    <Title className={classes.alumniTitle} style={{textAlign:"center", color:"white",}}>Almuni of DPSIS!</Title>
                </Center>
            </Anchor>
            <Text style={{backgroundColor:"#31302f",color:"#f8eee1"}} align="center">THERE'S MORE TO LIFE THAN STUDIES</Text>
            <Anchor href="/newsletter" underline={false}>
                <Center style={{backgroundImage:`url("https://images.unsplash.com/photo-1624269305548-1527ef905ff6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=942&q=80")`,backgroundRepeat:"no-repeat no-repeat",backgroundSize:"cover",height:"400px",backgroundPosition: "center center"}}>
                    <Title className={classes.newsletterTitle} style={{color:"white", textDecoration:"underline"}}>SCHOOL NEWSLETTER!</Title>
                </Center>
            </Anchor>
            <Text style={{backgroundColor:"#fbb04c",color:"white"}} align="center">NOT SURE WHERE YOU ARE, BUT YOU ARE DEFINITELY HERE.</Text>
        </>
    )
}

export default Home