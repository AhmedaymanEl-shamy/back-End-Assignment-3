const fs = require("node:fs")
const http = require("node:http")
const { emit } = require("node:process")


// Q1
// const readStream = fs.createReadStream('./big.txt')

// readStream.on("open",()=>{
    //     console.log("file is opened");
    
    // })
    
    // readStream.on("ready",()=>{
        //     console.log("file is ready");
        
        // })
        // readStream.on("data",(chunks)=>{
            //     console.log("================");
            //     console.log(chunks);
            
            
            // })
            // readStream.on("end",()=>{
                //     console.log("file is ended");
                
                // })
                // readStream.on("close",()=>{
                 //     console.log("file is closed");
                    
                    // })
                    
 // ------------------------------------------------------------------------------>
     
     // Q2:

    //   const readStream = fs.createReadStream('./source.txt')
    //   const wrireStream = fs.createWriteStream("./dest.txt",)
      
    //     readStream.on('data',(chunk)=>{
    //       wrireStream.write(chunk)
    //     })

    //     readStream.on("end",()=>{
    //         wrireStream.end(()=>{
    //             console.log("file content copied");
                
    //         })
            
    //     })
         // ------------------------------------------------------------------------------>
        
        //  Q3:


        //   const readStream = fs.createReadStream("./data.txt")
        //   const wrireStream = fs.createWriteStream("./data.txt.bg")
        
        //     readStream.pipe(wrireStream)

         // ------------------------------------------------------------------------------>


                                      // API

        //  Q1:

        //    const server =  http.createServer((req,res)=>{
        //           const {url,method} =  req
                    
        //           if(url == "/user" && method == "POST"){
                  
                  
            
                  
        //           let data = ""

        //           req.on("data",(chunk)=>{
                      
        //                 data += chunk
        //                 data = JSON.parse(data);
                        
                        
        //             })
                    
                    
                    
                    
        //             req.on("end",()=>{
        //                     const {email} = data
        //                     console.log(email);
                            
        //                 let userData =  fs.readFileSync("./users.json",{encoding:"utf-8"})
                  
        //                  userData = JSON.parse(userData)


        //                 const exist = userData.find((ele)=>{
        //                     return ele.email === email
        //                 })

        //                 if(exist){
        //                     res.writeHead(409,{"content-type":"application/json"})
        //                     res.end(JSON.stringify({massage:"user already exist"}))
        //                     return;
        //                 }
        //                 userData.push(data)
        //                 userData = JSON.stringify(userData)
        //                 fs.writeFileSync('./users.json',userData)
        //                 res.writeHead(201,{"content-type":"application/json"})
        //                 res.end(JSON.stringify({message:"user added succefully"}))
        //             })
        //           }
        //    })


        // ------------------------------------------------------------------>
        // Q2:
        //    const server =  http.createServer((req,res)=>{
        //         const {url,method} = req

                
                
        //         if(url.startsWith("/user") && method == "PATCH"){
                    
        //             const id = url.split("/")[2]
        //             console.log(id);
        //             let data = ""
        //             req.on("data",(chunk)=>{
                        
        //             data += chunk

        //             })
                    
        //             req.on("end",()=>{
                        
        //            let oldData = fs.readFileSync('./users.json',{encoding:"utf-8"})
                    
        //                 oldData = JSON.parse(oldData)
                        
        //             const userIndex = oldData.findIndex((ele)=>{

        //                     return ele.id === id
        //                 })

        //                 if(userIndex == -1){
        //                     res.writeHead(404,{"content-type":"application/json"})
        //                     res.end(JSON.stringify({massage:"user not found"}))
        //                     return;
        //                 }
        //                 data = JSON.parse(data)
        //                 Object.assign(oldData[userIndex],data)
        //                 oldData = JSON.stringify(oldData)
        //                 console.log({oldData:oldData});
        //                 console.log({data:data});
                        
        //                 fs.writeFileSync('./users.json',oldData)
        //                 res.writeHead(201,{"content-type":"application/json"})
        //                 res.end(JSON.stringify({massage:"user updated successfully"}))
        //             })
        //         }
        //    })


        // ------------------------------------------------------------------------>

             // Q:3

        //       const server =  http.createServer((req,res)=>{
        //         const {url,method} = req

                
                
        //         if(url.startsWith("/user") && method == "DELETE"){
                    
        //             const id = url.split("/")[2]
        //             console.log(id);
        //             req.on("data",()=>{
                        
        //             })
        //             req.on("end",()=>{
                        
        //            let oldData = fs.readFileSync('./users.json',{encoding:"utf-8"})
                    
        //                 oldData = JSON.parse(oldData)
                        
        //             const userIndex = oldData.findIndex((ele)=>{

        //                     return ele.id === id
        //                 })

        //                 if(userIndex == -1){
        //                     res.writeHead(404,{"content-type":"application/json"})
        //                     res.end(JSON.stringify({massage:"user not found"}))
        //                     return;
        //                 }
        //                 let koo = oldData.splice(oldData[userIndex],1)
        //                 console.log(koo);
                        
        //                 oldData = JSON.stringify(oldData)
                        
        //                 fs.writeFileSync('./users.json',oldData)
        //                 res.writeHead(201,{"content-type":"application/json"})
        //                 res.end(JSON.stringify({massage:"user Deleted successfully"}))
        //             })
        //         }
        //    })
            // ------------------------------------------------------------------------------>

            // Q:4

            // const server = http.createServer((req,res)=>{
            //     const {url,method} = req

            //     if(url == "/user" && method == "GET"){

            //        const data =  fs.readFileSync('./users.json',{encoding:"utf-8"})

            //         res.writeHead(200,{"content-type":"application/json"})
            //         res.write(data)
            //         res.end()
            //         return;

            //     }

            // })
        // ---------------------------------------------------------------->

            // Q:5

                const server = http.createServer((req,res)=>{

                    const {url, method} = req

                    if (url.startsWith("/user") && method == "GET" ) {
                        
                    const id = url.split("/")[2]
                    

                       let userData = fs.readFileSync('./users.json',{encoding:'utf-8'})
                        userData = JSON.parse(userData)
                       let userIndex = userData.find((ele)=>{
                       return ele.id === id
                       })   

                       
                    
                       if(userIndex == undefined){
                        res.writeHead(404,{"content-type":"application/json"})
                        res.end(JSON.stringify({massage:"user not found",success:false}))
                        return;
                       }else{
                            userIndex = JSON.stringify(userIndex)
                            res.writeHead(200,{"content-type":"application/json"})
                            res.write(userIndex)
                           res.end()
                         return;
                       }


                    }

                })


            const port =3000

            server.listen(port,()=>{
                console.log("server running on port",port);
                
            })

