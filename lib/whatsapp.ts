export function whatsappLink(phone:string) {
 const digits=phone.replace(/\D/g,"");
 const number=/^[6-9][0-9]{9}$/.test(digits)?"91"+digits:digits;
 if(!/^[1-9][0-9]{7,14}$/.test(number))return undefined;
 const query=new URLSearchParams({text:"Hello MRG Trust, I’d like to learn more about your work."});
 return "https://wa.me/"+number+"?"+query;
}