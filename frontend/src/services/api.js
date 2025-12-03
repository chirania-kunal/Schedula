const BASE_URL =process.env.REACT_APP_BASE_URL

// AUTH ENDPOINTS
export const endpoints = {
  SIGNUP_API: BASE_URL + "/auth/signUp",
  LOGIN_API: BASE_URL + "/auth/login",
  GETME_API: BASE_URL + "/auth/getMe",
}

// Task Endpoints

export const taskEndpoints = {
  CREATE_TASK_API : BASE_URL + "/tasks/createTask",
  GET_TASKS_API :BASE_URL+ "/tasks/getTasks",
  GET_TASK_API: BASE_URL + "/tasks/getTask",
  UPDATE_TASK_API : BASE_URL + "/tasks/updateTask",
  DELETE_TASK_API : BASE_URL + "/tasks/deleteTask",
  START_TASK_API : BASE_URL + "/tasks/startTask/:id/start",
  STOP_TASK_API : BASE_URL + "/tasks/stopTask/:id/stop",
}


export const dailyActivityEndpoints ={
  GET_DAILY_ACTIVITY_API : BASE_URL + "/daily-activities/",
  GET_MONTHLY_ACTIVITY_API : BASE_URL + "/daily-activities/month",
  UPDATE_DAILY_STATS: BASE_URL + "/daily-activites/update",
  GET_PRODUCTIVITY_STREAK : BASE_URL + "/daily-activites/streak",
}

