import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
export default function SignIn() {
  function validationSchema(values) {
    let validationSchema = new Yup.object({
      email: Yup.string().email().required("email is required"),
      password: Yup.string()
        .required("Password required"),
    });
    return validationSchema;
  }
  let signInForm = useFormik({
    initialValues: {
      email: "",
      password: "",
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
      .post("https://ecommerce.routemisr.com/api/v1/auth/signin", values)
      .then((response) => {
        localStorage.setItem('token',response.data.token)
        navigate('/Products')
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
      <form className="p-5" onSubmit={signInForm.handleSubmit}>
        <h1>SignIn</h1>
        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            onChange={signInForm.handleChange}
            onBlur={signInForm.handleBlur}
            value={signInForm.values.email}
            name="email"
            type="email"
            className="form-control"
            id="email"
            aria-describedby="emailHelp"
            placeholder="Enter email"
          />
        </div>
        {signInForm.errors.email && signInForm.touched.email ? (
          <p className="alert alert-danger">{signInForm.errors.email}</p>
        ) : (
          ""
        )}

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            onChange={signInForm.handleChange}
            onBlur={signInForm.handleBlur}
            name="password"
            type="password"
            className="form-control"
            id="password"
            placeholder="Password"
          />
        </div>
        {signInForm.errors.password && signInForm.touched.password ? (
          <p className="alert alert-danger">{signInForm.errors.password}</p>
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
            disabled={!(signInForm.dirty || signInForm.isValid)}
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
