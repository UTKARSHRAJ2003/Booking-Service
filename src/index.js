require('module-alias/register');
const express=require("express");
const { Serverconfig } = require('@config'); 

const app=express();
const apiroutes=require('@route');
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use('/api',apiroutes);

app.listen(Serverconfig.PORT, async()=>{
    console.log(`server is successfull created at port:${Serverconfig.PORT}`);
})