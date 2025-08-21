import axios from "axios";
import { useEffect, useState } from "react";
import ProfessorInformation from "../../ProfessorInformation";

export interface IGetUserList {
      _id: string
    name: string
  email: string
  password: string;
  role: string;
  __v: number
}

function AuthHomePage(){
    const [users, setUsers] = useState<IGetUserList[]>([]);
    useEffect(()=> {
        const accessToken = localStorage.getItem("accessToken");
        console.log("Retrieved token:", accessToken); // Debug
        
if (!accessToken) {
    alert("No token found in localStorage");
    return;
  }


        async function fetchData(){
            axios
            .get("http://localhost:3000/users/list", {
                headers:{
                    Authorization: `Bearer ${accessToken}`,
                },
            })
            .then((response) => {
                const userList: IGetUserList[] = response?. data?. users || [];
                setUsers(userList);

            })
            .catch((error)=>{
                console.log("error => ", error);
                const errors = error?.response?.data?.message || "An error occurred";
                alert(errors);
            } ); 

            }
            fetchData(); }, []);

            return (
                <div>
                    {users?.map((user, index) =>{

                        return(
                            <ProfessorInformation
                             key={index}
                            id = {user?. _id}
                            name = {user?.name}
                            email = {user?. email}

                            />);
                     }) 
                    }

                    
                </div>
            );

        }
        
 export default AuthHomePage;

       