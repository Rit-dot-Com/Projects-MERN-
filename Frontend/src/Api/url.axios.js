import axios from "axios";
const BackendUrl = axios.create({
    baseURL: "http://localhost:3000/api/v1/notesApp"
})
export default BackendUrl