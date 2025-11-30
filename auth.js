import supabase from "./config";

const adminEmail = 'maliha@gmail.com';



async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password
  });

  if (error) {
    console.error(error.message);
    return error.message;
  }

  alert("Signup successful:", data);
  return data;
}






async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    console.error(error.message);
    return error.message;
  }

  console.log("Login successful:", data);
  return data;
}



let register = document.getElementsByClassName('btn')


function check() {
    
    if (email === adminEmail){
    window.location.href = './admin.html'
}
else{
    window.location.href = './user.html'
}
e.preventDefault
}

register.addEventListener('click' , check())


async function logout() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error(error.message);
    return error.message;
  }

  alert("Logged out successfully");
}