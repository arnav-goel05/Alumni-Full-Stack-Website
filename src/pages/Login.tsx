import { Button, Center, Grid, NativeSelect, PasswordInput, TextInput } from "@mantine/core";
import { useElementSize, useMediaQuery } from "@mantine/hooks";
import { useEffect, useRef, useState } from "react";
import { doc, setDoc, getDoc } from "firebase/firestore";
import DrawerNav from "../components/drawerNav"
import HeaderNav from "../components/headerNav"
import { db, auth } from "../firebase-config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { sendSignInLinkToEmail, createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { collection, query, where, getDocs } from "firebase/firestore";

const Login = () => {
  let navigate = useNavigate();
  const matches = useMediaQuery('(min-width: 1120px)');
  const matches2 = useMediaQuery('(min-width: 993px)');
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('Student')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [statusError, setStatusError] = useState('')

  const submission = (e: any) => {
    setEmailError('')
    setPasswordError('')
    setStatusError('')
    e.preventDefault()
    signInWithEmailAndPassword(auth, email, password)
      .then(async () => {
        if (status == "Student") {
          const Ref = collection(db, "Student");
          const q = query(Ref, where("email", "==", email));
          const data = await getDocs(q);
          console.log(data)
          if (data.empty == true) {
            setStatusError("Make sure you have selected the correct field.")
            return
          }
          data.forEach((doc) => {
            sessionStorage.setItem("name", doc.data().name)
            sessionStorage.setItem("grade", doc.data().grade)
            sessionStorage.setItem("board", doc.data().board)
            sessionStorage.setItem("section", doc.data().section)
            sessionStorage.setItem("house", doc.data().house)
            sessionStorage.setItem("id", doc.data()["enrolment number"])
            sessionStorage.setItem("email", doc.data().email)
            sessionStorage.setItem("password", doc.data().password)
            sessionStorage.setItem("avatar color", doc.data()["avatar color"])
            sessionStorage.setItem("avatar initial", doc.data()["avatar initial"])
            sessionStorage.setItem("status", status)
            navigate('/')
          })
        } else if (status == "Alumni") {
          const Ref = collection(db, "Alumni");
          const q = query(Ref, where("email", "==", email));
          const data = await getDocs(q);
          console.log(data)
          if (data.empty == true) {
            setStatusError("Make sure you have selected the correct field.")
            return
          }
          data.forEach((doc) => {
            sessionStorage.setItem("name", doc.data().name);
            sessionStorage.setItem("degree", doc.data().degree)
            sessionStorage.setItem("graduation year", doc.data()["graduation year"])
            sessionStorage.setItem("university year", doc.data()["university year"])
            sessionStorage.setItem("description", doc.data().description)
            sessionStorage.setItem("university", doc.data().university)
            sessionStorage.setItem("email", doc.data().email)
            sessionStorage.setItem("id", email)
            sessionStorage.setItem("password", doc.data().password)
            sessionStorage.setItem("avatar color", doc.data()["avatar color"])
            sessionStorage.setItem("avatar initial", doc.data()["avatar initial"])
            sessionStorage.setItem("status", status)
            navigate('/')
          })

        }
      }).catch((error) => {
        if (error.message == "Firebase: Error (auth/invalid-email).") {
          setEmailError("Invalid email")
          return
        } else if (error.message == "Firebase: Error (auth/wrong-password).") {
          setPasswordError("Invalid password")
          return
        } else if (error.message == "Firebase: Error (auth/user-not-found).") {
          setEmailError("Email not present")
          return
        } else {
          alert(error.message)
          return
        }
      });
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
                  <form onSubmit={submission}>
                    <NativeSelect error={statusError} value={status} onChange={(event) => setStatus(event.currentTarget.value)} data={['Student', 'Alumni']} label="Your status" required />
                    <TextInput error={emailError} type="email" style={{ marginTop: "20px" }} value={email} onChange={(event) => setEmail(event.currentTarget.value)} label="Your email" required></TextInput>
                    <PasswordInput error={passwordError} style={{ marginTop: "20px" }} value={password} onChange={(event) => setPassword(event.currentTarget.value)} label="Password" required />
                    <Button color="dark" type="submit" fullWidth style={{ marginTop: "20px" }}>Login</Button>
                  </form>
                </Grid.Col>

              </Grid>
            </Center>
          </Grid.Col>
          {matches2 ? <Grid.Col md={1} sm={0} xs={0}></Grid.Col> : <></>}
          {matches2 ?
            <Grid.Col md={3} style={{ height: "100%", backgroundImage: `url('https://images.unsplash.com/photo-1660748054768-33282c43c318?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=377&q=80')`, backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center center" }}>
            </Grid.Col> : <></>}
          {matches2 ? <Grid.Col md={1} sm={0} xs={0}></Grid.Col> : <></>}
        </Grid>
      </div>

    </>
  )
}

export default Login