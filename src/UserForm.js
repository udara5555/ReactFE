import { Button, Grid, Typography } from "@mui/material";
import { hover } from "@testing-library/user-event/dist/hover";
import { useEffect, useState } from "react";

const UserForm = ({addUser,updateUser,submitted,data,isEdit}) => {

    const [id, setId] = useState(0) ;
    const [name, setName] = useState('') ;

    useEffect(() => {
        if(!submitted){
            setId(0);
            setName('');
        }
    }, [submitted]);


    useEffect(() => {
        if(data?.id&&data.id!==0){
            setId(data.id);
            setName(data.name);
        }
    }, [data]);

    return (
        <Grid
            container
            spacing={2}
            sx={{
                backgroundColor: 'white',
                marginBottom:'30px',
                display:'block'
            }}>
                <Grid item xs={12}>
                    <Typography component={'h1'} sx={{color:'black'}}>UserForm</Typography>
                </Grid>

                <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography
                        component={'label'}
                        htmlFor="id"
                        sx={{ color: 'black',
                            maeginRight: '10px',
                            fontSize: '18px',
                            width: '100px',
                            display: 'block'
                         }}
                    >
                        User ID:
                    </Typography>
                    <input
                        type="number"
                        id="id"
                        name="id"
                        value={id}
                        onChange={e => setId(e.target.value)}
                        style={{ width: '300px', height: '30px', fontSize: '16px' }}
                    />
                </Grid>

                <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography
                        component={'label'}
                        htmlFor="id"
                        sx={{ color: 'black',
                            maeginRight: '10px',
                            fontSize: '18px',
                            width: '100px',
                            display: 'block'
                         }}
                    >
                        Name:
                    </Typography>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        style={{ width: '300px', height: '30px', fontSize: '16px' }}
                    />
                </Grid>

                <Button
                    sx={{
                        backgroundColor:'rgba(108, 117, 245, 0.8)',
                        margin:'auto',
                        marginBottom:'20px',
                        marginTop:'20px',
                        ':&hover': {
                            opacity:'0.7',
                            backgroundColor:'rgba(108, 117, 245, 0.8)'
                        }
                    }}
                    onClick={()=>isEdit? updateUser({id,name}):addUser({id,name})}  
                >
                    {isEdit ? 'Update User' : 'Add User'}
                </Button>
        </Grid>
    );
}

export default UserForm;