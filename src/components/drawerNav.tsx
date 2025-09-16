import { Burger, Header, Text, Drawer, Avatar, Group } from "@mantine/core";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase-config";
import { signOut } from "firebase/auth";

const DrawerNav = () => {
  const [opened, setOpened] = useState(false);
  const navigate = useNavigate();

  const renderAuthSection = () => {
    if (sessionStorage.getItem("name") === null) {
      return (
        <>
          <Text style={{ margin: "2px", cursor: "pointer" }} onClick={() => navigate("/login")}>
            Login
          </Text>
          <Text style={{ margin: "2px", cursor: "pointer" }} onClick={() => navigate("/join-now")}>
            Join Now!
          </Text>
        </>
      );
    } else {
      return (
        <>
          <Text 
            style={{ cursor: "pointer" }}
            onClick={() => {
              signOut(auth)
                .then(() => {
                  sessionStorage.clear();
                  navigate("/");
                })
                .catch((error: Error) => {
                  alert(error.message);
                });
            }}
          >
            Logout
          </Text>
          <Group style={{ marginTop: "20px" }}>
            <Avatar 
              styles={{ 
                placeholder: { 
                  backgroundColor: sessionStorage.getItem("avatar color") || "#000", 
                  color: "white" 
                } 
              }}
            >
              {sessionStorage.getItem("avatar initial")}
            </Avatar>
            <Text>Hey {sessionStorage.getItem("name")}</Text>
          </Group>
        </>
      );
    }
  };

  return (
    <>
      <Header height={60} p="md">
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', gap: "20px" }}>
          <Burger opened={opened} onClick={() => setOpened(true)} />
        </div>
      </Header>
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        title="DIPSITES"
        padding="xl"
        size="sm"
      >
        <Text style={{ margin: "2px", cursor: "pointer" }} onClick={() => navigate("/")}>
          Dashboard
        </Text>
        <Text style={{ margin: "2px", cursor: "pointer" }} onClick={() => navigate("/studentcouncil-house-events")}>
          Student Council and House Events
        </Text>
        <Text style={{ margin: "2px", cursor: "pointer" }} onClick={() => navigate("/alumni-posts")}>
          Alumni
        </Text>
        <Text style={{ margin: "2px", cursor: "pointer" }} onClick={() => navigate("/newsletter")}>
          Newsletter
        </Text>
        <Text style={{ margin: "2px", cursor: "pointer" }} onClick={() => navigate("/settings")}>
          Settings
        </Text>
        {renderAuthSection()}
      </Drawer>
    </>
  );
};

export default DrawerNav;