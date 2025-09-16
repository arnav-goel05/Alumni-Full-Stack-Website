import { Card, Grid, Stack, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useEffect, useState } from "react";
import DrawerNav from "../components/drawerNav";
import { collection, getDocs } from "firebase/firestore";
import HeaderNav from "../components/headerNav";
import { db } from "../firebase-config";

interface AlumniData {
  name: string;
  university: string;
  degree: string;
  "university year": string;
  "graduation year": string;
  description: string;
  id: string;
}

const Alumni = () => {
  const matches = useMediaQuery('(min-width: 1120px)');
  const [alumni, setAlumni] = useState<AlumniData[]>([]);

  useEffect(() => {
    const fetchAlumni = async () => {
      const data = await getDocs(collection(db, "Alumni"));
      setAlumni(data.docs.map((doc) => ({ ...doc.data(), id: doc.id }) as AlumniData));
    };
    fetchAlumni();
  }, []);


  return (
    <>
      {matches ? <HeaderNav /> : <DrawerNav />}
      <Grid style={{ margin: "0px", padding: "20px" }}>
        {alumni.map((data) => {
          return (
            <Grid.Col key={data.id} xs={12} sm={6} md={4}>
              <Card p="lg" style={{ border: "1px solid black" }}>
                <Card.Section>
                  <Stack justify="flex-end" style={{ padding: "10px" }} spacing={5}>
                    <Text weight={500} size="lg" style={{ color: "black" }}>
                      {data.name}
                    </Text>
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
            </Grid.Col>
          );
        })}
      </Grid>
    </>
  );
};

export default Alumni;