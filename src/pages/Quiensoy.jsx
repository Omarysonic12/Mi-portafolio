import{Box,Button,colors,Container,Typography} from '@mui/material';
import HorizontalRuleIcon from '@mui/icons-material/HorizontalRule';
import SchoolIcon from '@mui/icons-material/School';
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import FavoriteIcon from '@mui/icons-material/Favorite';

function Quiensoy(){
    return(
        <Box sx={{
            minHeight:"120px",
            display:"flex",
            alignItems:"center",
            backgroundColor:"#f7f7f7",
            py:"10px"
        }}>
            <Container maxWidth="lg">
                <Box sx={{
                    display:"flex",
                    alignItems:"center",
                    gap:6
                }}>
                    <Box sx={{
                        display:"flex",
                        alignItems:"center"
                    }}>
                        <Box component="img"
                        src="/img/Yo.jpg"
                        alt='soy yo we'
                        sx={{
                            width:250,
                            height:300,
                            objectFit:"cover"
                            
                        }}></Box>
                    </Box>


                     
                        <Box sx={{
                            display:"flex",
                            flexDirection:"column",
                            alignItems:"center",
                            justifyContent:"center",
                        }}>
                    <Typography variant='h4'
                    sx={{
                        color:"#000",
                        fontWeight:"bold",
                        
                    }}> <HorizontalRuleIcon sx={{
                        color:"#90d5ff",
                        fontSize:40
                       }}/>Quien soy
                    </Typography>

                    <Box sx={{
                    display:"flex",
                    flexDirection:"column" ,
                    alignItems:"center",
                    
                   
                }}>
                    <Typography variant='subtitle2'
                    sx={{
                        color:"#000",
                        fontWeight:"light",
                        

                    }}>
                        Hola,soy Omar un desarrollador<br></br>
                        independiente que disfruta aprender<br></br>
                        resolver problemas y construir proyectos <br></br>
                        innovadores en la web.
                    </Typography>                    
                    </Box>
                    
                    <Box sx={{
                    display:"flex",
                    alignItems:"center",

                  }}>
                      <Button variant='contained'sx={{
                        backgroundColor:"#90d5ff",
                        textTransform:"none",
                        borderRadius:2,
                        ml:-15
                    }}>Conoce mas →</Button>
                  </Box>

                    
                </Box>
                <Box sx={{
                    borderLeft:"2px solid #90d5ff",
                    pl:5,
                    py:1,
                    display:"flex",
                    alignItems:"flex-star",
                    flexDirection:"column",
                    gap:3
                }}> <Box 
                sx={{ 
                display: "flex", 
                alignItems: "center", 
                gap: 3 
                }}>
                <SchoolIcon sx={{ 
                    color: "#90d5ff", 
                    fontSize: 40 
                    }} />
                <Typography>Siempre aprendiendo</Typography>
               </Box>

               <Box sx={{
                display:"flex",
                alignItems:"center",
                gap:3
               }}>
                <ElectricBoltIcon sx={{
                    color:"#90d5ff",
                    fontSize:40
                    
                }}/>
                <Typography>Apasionado por la tecnologia</Typography>
               </Box>

               <Box sx={{
                display:"flex",
                alignItems:"center",
                gap:3
               }}>
                <FavoriteIcon sx={{
                    color:"#90d5ff",
                    fontSize:40
                }}/>
                <Typography>En busca de grandes ideas</Typography>
               </Box>
                    
                </Box>









                
                </Box>
                
                

             

              
            </Container>
        </Box>

    )
}

export default Quiensoy