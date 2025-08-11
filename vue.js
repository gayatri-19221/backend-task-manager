const API = process.env.VUE_APP_API_URL;
 getTasks() 
{
  const res = await axios.get(`${API}/tasks`);
  this.tasks = res.data;
}
