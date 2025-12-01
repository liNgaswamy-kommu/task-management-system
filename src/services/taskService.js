import axios from "axios";

const BASE_URL = "http://localhost:8080/api/tasks";

export const getTasks = () => axios.get(BASE_URL);

export const addTask = (task) => axios.post(BASE_URL, task);

// nothing just now testing GIT
