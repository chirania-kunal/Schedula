import { toast } from "react-hot-toast"

import { setLoading, setToken } from "../../slices/authSlice"
import {task,totalTasks,totalHours} from "../../slices/taskSlice"

import { setUser } from "../../slices/profileSlice"
import { apiConnector } from "../apiConnector"
import { taskEndpoints } from "../api"

const {
  GET_TASKS_API,
  GET_TASK_API,
    CREATE_TASK_API,
    UPDATE_TASK_API,
    DELETE_TASK_API,
    START_TASK_API,
    STOP_TASK_API
  } = taskEndpoints
  

// export function signUp(formData,navigate) {
//   return async (dispatch) => {
//     const toastId = toast.loading("Loading...")
//     dispatch(setLoading(true))
//     try {
//       console.log('jfdkdjf');
//       const response = await apiConnector("POST", SIGNUP_API, formData)

//       console.log("SIGNUP API RESPONSE............", response)

//       if (!response.data.success) {
//         throw new Error(response.data.message)
//       }
//       toast.success("Signup Successful")
//       navigate("/about")
//     } catch (error) {
//       console.log("SIGNUP API ERROR............", error)
//       toast.error("Signup Failed")
//       navigate("/signUp")
//     }
//     dispatch(setLoading(false))
//     toast.dismiss(toastId)
//   }
// }


// export const getTasks = async (token,body) => {
//   const toastId = toast.loading("Loading...");
//   console.log(body);
//   try {
//     const response = await apiConnector(
//       "GET",
//       GET_TASKS_API,
//       body , // ❗ GET request has no body
//       {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       }
//     );

//     console.log("GET TASKS API RESPONSE....", response.data.data);


//     if (!response.data.success) {
//       throw new Error(response.data.message);
//     }
    
//     return response.data.data;
//   } catch (error) {
//     console.log("GET TASKS API ERROR............", error);
//     toast.error("Error in Loading Task");
//   } finally {
//     toast.dismiss(toastId);
//   }
// };




export const createTaskAPI = async (token, taskData) => {
  try {
    console.log('before calling');
    console.log(taskData);
    const response = await apiConnector(
      "POST",
      CREATE_TASK_API,
      taskData,
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("CREATE TASK API RESPONSE:", response.data);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Task created successfully");
    return response.data;   // IMPORTANT
  } catch (error) {
    console.log("CREATE TASK API ERROR:", error);
    toast.error("Error creating task");
    return null;
  }
};



export const updateTaskAPI = async (token, taskId, taskData) => {
  try {
    console.log(taskId);
    console.log(taskData);
    const response = await apiConnector(
      "PUT",
      `${UPDATE_TASK_API}/${taskId}`,
      taskData,
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("UPDATE TASK API RESPONSE:", response.data);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Task updated successfully");

    return response.data; // must return this so frontend knows update is done
  } catch (error) {
    console.error("UPDATE TASK API ERROR:", error);
    toast.error("Error updating task");
    return null; // so the caller knows there was an error
  }
};


export const deleteTaskAPI = async (token, taskId) => {
  try {
    console.log(taskId);
    console.log(token);
    const body={
      taskId
    }

    const response = await apiConnector(
      "POST",
      `${DELETE_TASK_API}/${taskId}`,
      body,
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("DELETED TASK API RESPONSE:", response.data.data.tasks);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Task Deleted successfully");

    return response.data.data.tasks;
  } catch (error) {
    console.error("DELETE TASK API ERROR:", error);
    toast.error("Error deleting task");
    return null;
  }
};




// export function login(formData, navigate) {
//   return async (dispatch) => {
//     const toastId = toast.loading("Loading...")
//     dispatch(setLoading(true))
//     try {
//       const response = await apiConnector("POST", LOGIN_API,
//         formData
//       )

//       console.log("LOGIN API RESPONSE............", response)

//       if (!response.data.success) {
//         throw new Error(response.data.message)
//       }

//       toast.success("Login Successful")
//       dispatch(setToken(response.data.token))
//       const userImage = response.data?.user?.image
//         ? response.data.user.image
//         : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.user.firstName} ${response.data.user.lastName}`
//       dispatch(setUser({ ...response.data.user, image: userImage }))
//       // console.log("User data: ",response.data.user)
//       localStorage.setItem("token", JSON.stringify(response.data.token))
//       localStorage.setItem("user",JSON.stringify(response.data.user));
//       navigate("/dashboard")
//     } catch (error) {
//       console.log("LOGIN API ERROR............", error)
//       toast.error("Login Failed")
//     }
//     dispatch(setLoading(false))
//     toast.dismiss(toastId)
//   }
// }


// export function getProfile() {
//   return async (dispatch) => {
//     const toastId = toast.loading("Loading Profile...");
//     dispatch(setLoading(true));
//     try {
//       const response = await apiConnector("GET", GETME_API);

//       console.log("GET PROFILE API RESPONSE............", response);

//       if (!response.data.success) {
//         throw new Error(response.data.message);
//       }

//       const userData = response.data.user;
//       const userImage = userData?.image
//         ? userData.image
//         : `https://api.dicebear.com/5.x/initials/svg?seed=${userData.firstName} ${userData.lastName}`;

//       dispatch(setUser({ ...userData, image: userImage }));

//       // also update localStorage so data persists
//       localStorage.setItem("user", JSON.stringify({ ...userData, image: userImage }));

//       toast.success("Profile Loaded");
//     } catch (error) {
//       console.log("GET PROFILE API ERROR............", error);
//       toast.error("Failed to load profile");
//     }
//     dispatch(setLoading(false));
//     toast.dismiss(toastId);
//   };
// }


// export function getPasswordResetToken(email, setEmailSent) {
//   return async (dispatch) => {
//     const toastId = toast.loading("Loading...")
//     dispatch(setLoading(true));
//     try {
//       const response = await apiConnector("POST", RESETPASSTOKEN_API, {
//         email,
//       })

//       console.log("RESETPASSTOKEN RESPONSE............", response)

//       if (!response.data.success) {
//         throw new Error(response.data.message)
//       }

//       toast.success("Reset Email Sent")
//       setEmailSent(true)
//     } catch (error) {
//       console.log("RESETPASSTOKEN ERROR............", error)
//       toast.error("Failed To Send Reset Email")
//     }
//     toast.dismiss(toastId)
//     dispatch(setLoading(false))
//   }
// }

// export function resetPassword(password, confirmPassword, token) {
//   return async (dispatch) => {
//     const toastId = toast.loading("Loading...")
//     dispatch(setLoading(true))
//     try {
//       const response = await apiConnector("POST", RESETPASSWORD_API, {
//         password,
//         confirmPassword,
//         token,
//       })

//       console.log("RESETPASSWORD RESPONSE............", response)

//       if (!response.data.success) {
//         throw new Error(response.data.message)
//       }

//       toast.success("Password Reset Successfully");
//       // navigate("/login")
//     } catch (error) {
//       console.log("RESET PASSWORD ERROR............", error)
//       toast.error("Failed To Reset Password")
//     }
//     toast.dismiss(toastId)
//     dispatch(setLoading(false))
//   }
// }

// export function logout(navigate) {
//   return (dispatch) => {
//     dispatch(setToken(null))
//     dispatch(setUser(null))
//     localStorage.removeItem("token")
//     localStorage.removeItem("user")
//     toast.success("Logged Out")
//     navigate("/login")
//   }
// }