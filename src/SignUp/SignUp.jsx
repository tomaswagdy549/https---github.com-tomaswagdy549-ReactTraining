import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
export default function SignUp() {
  function validationSchema(values) {
    let validationSchema = new Yup.object({
      name: Yup.string()
        .min(2)
        .max(16)
        .required("first name should not exceed 16 nad more than 2"),
      email: Yup.string().email().required("email is required"),
      password: Yup.string()
        .matches(
          /^[A-Z][A-Za-z0-9@]{6,}$/,
          "Password must have 7 chracters or more , start with capital",
        )
        .required("Password required"),
      rePassword: Yup.string()
        .oneOf([Yup.ref("password")])
        .required("match your password"),
    });
    return validationSchema;
  }
  let signUpForm = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
    },
    validationSchema,
    onSubmit: (values) => {
      SignUp(values);
    },
  });
  let [loading, setLoading] = useState(false);
  let [errorMessage, setErrorMessage] = useState("");
  let navigate = useNavigate();
  async function SignUp(values) {
    setLoading(true);
    axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signup", values)
      .then((response) => {
        setErrorMessage(response.data.message);
        navigate('/signin')
      })
      .catch((error) => {
        setErrorMessage(error.response.data.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }
  return (
    <>
      <form className="p-5" onSubmit={signUpForm.handleSubmit}>
        <h1>SignUp</h1>
        <div className="form-group">
          <label htmlFor="name">First name</label>
          <input
            onChange={signUpForm.handleChange}
            value={signUpForm.values.name}
            name="name"
            type="text"
            className="form-control"
            id="name"
            aria-describedby="emailHelp"
            placeholder="Enter first name"
          />
          {signUpForm.errors.name && signUpForm.touched.name ? (
            <p className="alert alert-danger">{signUpForm.errors.name}</p>
          ) : (
            ""
          )}
        </div>
        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            onChange={signUpForm.handleChange}
            onBlur={signUpForm.handleBlur}
            value={signUpForm.values.email}
            name="email"
            type="email"
            className="form-control"
            id="email"
            aria-describedby="emailHelp"
            placeholder="Enter email"
          />
        </div>
        {signUpForm.errors.email && signUpForm.touched.email ? (
          <p className="alert alert-danger">{signUpForm.errors.email}</p>
        ) : (
          ""
        )}

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            onChange={signUpForm.handleChange}
            onBlur={signUpForm.handleBlur}
            name="password"
            type="password"
            className="form-control"
            id="password"
            placeholder="Password"
          />
        </div>
        {signUpForm.errors.password && signUpForm.touched.password ? (
          <p className="alert alert-danger">{signUpForm.errors.password}</p>
        ) : (
          ""
        )}

        <div className="form-group">
          <label htmlFor="rePassword">Re-Password</label>
          <input
            onChange={signUpForm.handleChange}
            onBlur={signUpForm.handleBlur}
            name="rePassword"
            type="password"
            className="form-control"
            id="rePassword"
            placeholder="Password"
          />
        </div>
        {signUpForm.errors.rePassword && signUpForm.touched.rePassword ? (
          <p className="alert alert-danger">{signUpForm.errors.rePassword}</p>
        ) : (
          ""
        )}
        <br />
        {errorMessage != "" ? (
          <p className="alert alert-danger">{errorMessage}</p>
        ) : (
          ""
        )}
        {loading ? (
          <div className="spinner-border text-success" role="status">
            <span className="sr-only"></span>
          </div>
        ) : (
          <button
            disabled={!(signUpForm.dirty || signUpForm.isValid)}
            type="submit"
            className="btn btn-primary"
          >
            Submit
          </button>
        )}
      </form>
    </>
  );
}
