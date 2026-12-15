import nodemailer from 'nodemailer';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
 const origin=req.headers.origin;
 if(origin){try{if(new URL(origin).host!==req.headers.host)return res.status(403).json({error:'Origin not allowed'});}catch{return res.status(403).json({error:'Invalid origin'});}}
 const {name,email,message,category,website}=req.body||{};
 if(website)return res.status(400).json({error:'Invalid submission'});
 if(typeof name!=='string'||!name.trim()||name.length>120||typeof email!=='string'||email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof message!=='string'||!message.trim()||message.length>4000)return res.status(400).json({error:'Invalid contact details'});
 const user=process.env.GMAIL_USER,pass=process.env.GMAIL_APP_PASSWORD;
 if(!user||!pass)return res.status(503).json({error:'Email delivery not configured'});
 try{const transport=nodemailer.createTransport({service:'gmail',auth:{user,pass},connectionTimeout:10000,socketTimeout:15000});await transport.sendMail({from:user,to:user,replyTo:email,subject:'Apex portfolio enquiry',text:'Name: '+name+'\nEmail: '+email+'\nCategory: '+String(category||'General').slice(0,80)+'\n\n'+message});return res.status(200).json({ok:true});}catch{return res.status(502).json({error:'Delivery unavailable'});}
}
