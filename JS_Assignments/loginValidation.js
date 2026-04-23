function loginValidation(username,password)
{
if(username=='admin'&& password=='12345')
{
    console.log("Access Granted");
}
else
{
    console.log("access denied");
}
}
loginValidation('admin','123457')