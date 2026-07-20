import { v4 as uuidv4 } from "uuid";
import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setForm] = useState({ username: "", password: "", site: "" });
  const [passwordArry, setPasswordArry] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");

    if (passwords) {
      setPasswordArry(JSON.parse(passwords));
    }
  }, []);

  const showPass = () => {
    passwordRef.current.type = "text";
    if (ref.current.src.includes("/hide.png")) {
      ref.current.src = "/eye.png";
      passwordRef.current.type = "text";
    } else {
      ref.current.src = "/hide.png";
      passwordRef.current.type = "password";
    }
  };

  const savePass = () => {
  //   setPasswordArry([...passwordArry, { ...form, id: uuidv4() }]);
  //   if (passwordArry === ''){
  //   localStorage.setItem(
  //     "passwords",
  //     JSON.stringify([...passwordArry, { ...form, id: uuidv4() }]),
  //   );
  //   console.log([...passwordArry, form]);
  //   setForm({ username: "", password: "", site: "" })
  // };

   if (
    form.site.trim() === "" ||
    form.username.trim() === "" ||
    form.password.trim() === ""
  ) {
    toast.error("⚠️ Please fill all fields!", {
      position: "top-right",
      autoClose: 3000,
      theme: "dark",
    });
    return;  
  }

  const newPasswords = [...passwordArry, { ...form, id: uuidv4() }];

  setPasswordArry(newPasswords);
  localStorage.setItem("passwords", JSON.stringify(newPasswords));

  setForm({ site: "", username: "", password: "" });

  toast.success("✅ Password saved successfully!", {
    position: "top-right",
    autoClose: 3000,
    theme: "dark",
  });
}

  const deletePassword = (id) => {
     toast.info("🦄 Password Deleted Successfully!"), {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
     }
    console.log(["deleting password with id", id]);
    let c = confirm("Do you really want to delete this password?");
    if (c) {
      setPasswordArry(passwordArry.filter((item) => item.id !== id));
      localStorage.setItem(
        "passwords",
        JSON.stringify(passwordArry.filter((item) => item.id !== id)),
      );
    }
  };

  const editPassword = (id) => {
     toast.info("🦄 Password edited successfully!"), {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
     };  
    setForm(passwordArry.filter((i) => i.id === id)[0]);
    setPasswordArry(passwordArry.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const copyText = (text) => {
    toast.info("🦄 Copied to clipboard!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

      <div className=" bg-indigo-900 max-w-4xl mx-auto px-4 sm:px-6  mycontainer">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-700">&lt;</span>
          <span>pass</span>
          <span className="text-green-700">op/&gt;</span>
        </h1>
        <p className="text-green-700 text-lg  text-center">
          Your own Password Manager
        </p>

        <div className="flex  flex-col items-center p-4 gap-6 text-black">
          <input
            onChange={handleChange}
            value={form.site}
            placeholder="Enter wedsite url"
            className="w-full rounded-full border border-green-700  p-4 py-1 "
            type="text"
            name="site"
            id=""
          />
          <div className="flex flex-col md:flex-row w-full justify-between gap4  md:gap-8">
            <input
              onChange={handleChange}
              value={form.username}
              placeholder="Enter username"
              className="w-full rounded-full border border-green-700  p-4 py-1 "
              type="text"
              name="username"
              id=""
            />
            <div className="relative w-full">
              <input
                ref={passwordRef}
                onChange={handleChange}
                value={form.password}
                placeholder="Enter Password"
                className="w-full rounded-full border border-green-700  p-4 py-1 "
                type="password"
                name="password"
                id=""
              />
              <span
                className="absolute right-0 top-1 cursor-pointer"
                onClick={showPass}
              >
                <img
                  className="filter brightness-0"
                  ref={ref}
                  src="/eye.png"
                  alt="eye"
                />
              </span>
            </div>
          </div>
          <button
            onClick={savePass}
            className="flex justify-center items-center bg-green-700 rounded-full px-4 py-2 w-fit  hover:bg-blue-700 border-green "
          >
            <lord-icon
              src="https://cdn.lordicon.com/vjgknpfx.json"
              trigger="hover"
            ></lord-icon>
            Save Password
          </button>
        </div>
        <div className="passwords">
          <h2 className="font-bold text-3xl py-4">Your Passwords</h2>
          {passwordArry.length === 0 && <div>No passwords to show</div>}
          {passwordArry.length != 0 && (
            <table className="table-auto w-full rounded-md overflow-hidden">
              <thead className="bg-green-600  text-shadow-gray-900">
                <tr>
                  <th className="py-2">Site</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Password</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-cyan-700">
                {passwordArry.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td className="  py-2 border border-cyan-700">
                        <div className="flex justify-center items-center">
                          <a href={item.site} target="_blank">
                            {item.site}
                          </a>
                          <div
                            className="size-7 cursor-pointer"
                            onClick={() => {
                              copyText(item.site);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                              src="https://cdn.lordicon.com/wsaaegar.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="  w-32 py-2 border border-cyan-700">
                        <div className="flex justify-center items-center">
                          <span>{item.username}</span>
                          <div
                            className="size-7 cursor-pointer"
                            onClick={() => {
                              copyText(item.username);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                              src="https://cdn.lordicon.com/wsaaegar.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 border border-cyan-700">
                        <div className="flex justify-center items-center gap-2">
                          <span>{item.password}</span>
                          <div
                            className="size-7 cursor-pointer "
                            onClick={() => {
                              copyText(item.password);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                              src="https://cdn.lordicon.com/wsaaegar.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="py-2   border border-cyan-700">
                        <div className="flex justify-center items-center cursor-pointer gap-2">
                          <span>
                            <lord-icon
                              onClick={() => {
                                deletePassword(item.id);
                              }}
                              src="https://cdn.lordicon.com/skkahier.json"
                              trigger="hover"
                              style={{ width: "25px", height: "25px" }}
                            ></lord-icon>
                          </span>
                          <span className="cursor-pointer">
                            <lord-icon
                              onClick={() => {
                                editPassword(item.id);
                              }}
                              src="https://cdn.lordicon.com/exymduqj.json"
                              trigger="hover"
                              style={{ width: "25px", height: "25px" }}
                            ></lord-icon>
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
