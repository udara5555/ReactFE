import { Box } from "@mui/material";
import UserForm from "./UserForm";
import UsersTable from "./UsersTable";
import  axios  from "axios";
import { use, useEffect, useState } from "react";




const Users = () => {
  const [users, setUsers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});



  useEffect(() => {
    getUsers();   
  }, []);



  const getUsers = () => {
    axios.get("http://127.0.0.1:3001/api/users")
    .then(response=>{
      console.log("BACKEND DATA:", response.data); 
      setUsers(response.data||[]);
    })
    .catch(error=>{
      console.error("Error fetching users:", error);
    });
  }



  const addUser = (data) => {
    setSubmitted(true);
    const payload = {
      id: data.id,
      name: data.name,
    }

    axios.post("http://127.0.0.1:3001/api/createusers", payload)
    .then(response=>{
      getUsers();
      setSubmitted(false);
      isEdit(false);
    })
    .catch(error=>{
      console.error("Error creating user:", error);
    });
  }




  const updateUser = (data) => {
    setSubmitted(true);
    const payload = {
      id: data.id,
      name: data.name,
    }

    axios.post("http://127.0.0.1:3001/api/updateusers", payload)
    .then(response=>{
      getUsers();
      setSubmitted(false);
      isEdit(false);
    })
    .catch(error=>{
      console.error("Error creating user:", error);
    });
  }

  


  return (
    <Box
        sx={{
            width: '80%',
            margin: '50px auto',
            padding: '20px',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
        }}
    >
        <UserForm 
          addUser={addUser}
          submitted={submitted}
          data={selectedUser}
          isEdit={isEdit}
          updateUser={updateUser}
         />
        <UsersTable 
          rows={users}
          selectedUser={data=>{
            setSelectedUser(data);
            setIsEdit(true);
          }}
        />
    </Box>
        
    
  );
};

export default Users;