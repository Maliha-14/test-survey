import supabase from "./config";


async function signUp () {
    let { data, error } = await supabase.auth.signUp({
  email ,
  password
})
}