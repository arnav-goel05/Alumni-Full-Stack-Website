import { Avatar, Button, Header, Modal, NativeSelect, PasswordInput, Text, TextInput } from "@mantine/core";
import { useState } from "react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, db } from "../firebase-config";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const HeaderNav = () => {
  const [opened, setOpened] = useState(false);
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('Student');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [statusError, setStatusError] = useState('');

  const submission = (e: any) => {
    setEmailError('')
    setPasswordError('')
    setStatusError('')
    e.preventDefault()
    signInWithEmailAndPassword(auth, email, password)
      .then(async () => {
        if (status === "Student") {
          const Ref = collection(db, "Student");
          const q = query(Ref, where("email", "==", email));
          const data = await getDocs(q);
          console.log(data)
          if (data.empty == true) {
            setStatusError("Make sure you have selected the correct field.")
            return
          }
          data.forEach((doc: any) => {
            sessionStorage.setItem("name", doc.data().name);
            sessionStorage.setItem("grade", doc.data().grade);
            sessionStorage.setItem("board", doc.data().board);
            sessionStorage.setItem("section", doc.data().section);
            sessionStorage.setItem("house", doc.data().house);
            sessionStorage.setItem("id", doc.data()["enrolment number"]);
            sessionStorage.setItem("email", doc.data().email);
            sessionStorage.setItem("avatar color", doc.data()["avatar color"]);
            window.location.reload();
          });
        } else if (status == "Alumni") {
          const Ref = collection(db, "Alumni");
          const q = query(Ref, where("email", "==", email));
          const data = await getDocs(q);
          console.log(data)
          if (data.empty == true) {
            setStatusError("Make sure you have selected the correct field.")
            return
          }
          data.forEach((doc: any) => {
            sessionStorage.setItem("name", doc.data().name);
            sessionStorage.setItem("degree", doc.data().degree);
            sessionStorage.setItem("graduation year", doc.data()["graduation year"]);
            sessionStorage.setItem("university year", doc.data()["university year"]);
            sessionStorage.setItem("description", doc.data().description);
            sessionStorage.setItem("university", doc.data().university);
            sessionStorage.setItem("email", doc.data().email);
            sessionStorage.setItem("id", email);
            sessionStorage.setItem("avatar color", doc.data()["avatar color"]);
            window.location.reload();
          });

        }
      }).catch((error: Error) => {
        if (error.message === "Firebase: Error (auth/invalid-email).") {
          setEmailError("Invalid email");
          return;
        } else if (error.message === "Firebase: Error (auth/wrong-password).") {
          setPasswordError("Invalid password");
          return;
        } else if (error.message === "Firebase: Error (auth/user-not-found).") {
          setEmailError("Email not present");
          return;
        } else {
          alert(error.message);
          return;
        }
      });
  }

  const renderAuthSection = () => {
    if (sessionStorage.getItem("name") === null) {
      return (
        <>
          <Button 
            style={{ marginLeft: "auto" }} 
            color="dark" 
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
          <Text 
            style={{ cursor: "pointer" }} 
            onClick={() => navigate("/join-now")}
          >
            Join Now!
          </Text>
        </>
      );
    } else {
      return (
        <>
          <Text style={{ marginLeft: "auto" }}>Hey {sessionStorage.getItem("name")}</Text>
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
        </>
      );
    }
  };

  return (
    <>
      <Header height="60px" p="md">
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', gap: "20px" }}>
          <Text style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            Dashboard
          </Text>
          <Text 
            style={{ marginLeft: "auto", cursor: "pointer" }} 
            onClick={() => navigate("/studentcouncil-house-events")}
          >
            Student Council and House Events
          </Text>
          <Text style={{ cursor: "pointer" }} onClick={() => navigate("/alumni-posts")}>
            Alumni
          </Text>
          <Text style={{ cursor: "pointer" }} onClick={() => navigate("/newsletter")}>
            Newsletter
          </Text>
          <Text style={{ cursor: "pointer" }} onClick={() => navigate("/settings")}>
            Settings
          </Text>
          {renderAuthSection()}
        </div>
      </Header>
      <Modal centered opened={opened} onClose={() => setOpened(false)} title="Login In">
        <form onSubmit={submission}>
          <NativeSelect 
            error={statusError} 
            value={status} 
            onChange={(event) => setStatus(event.currentTarget.value)} 
            data={['Student', 'Alumni']} 
            label="Your status" 
            required 
          />
          <TextInput 
            error={emailError} 
            type="email" 
            style={{ marginTop: "5px" }} 
            value={email} 
            onChange={(event) => setEmail(event.currentTarget.value)} 
            label="Your email" 
            required
          />
          <PasswordInput 
            error={passwordError} 
            style={{ marginTop: "5px" }} 
            value={password} 
            onChange={(event) => setPassword(event.currentTarget.value)} 
            label="Password" 
            required 
          />
          <Button color="dark" type="submit" fullWidth style={{ marginTop: "15px" }}>
            Login
          </Button>
        </form>
      </Modal>
    </>
  );
};

export default HeaderNav;