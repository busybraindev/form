import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "./style/form.css";

const schema = yup.object().shape({
  firstname: yup.string().required("It's must u fill!!"),
  lastname: yup.string().required(),
  email: yup.string().email().required(),
  age: yup
    .number()
    .typeError("Age must be a number")
    .positive("Must be positive")
    .integer("Must be an integer")
    .required("Age is required"),
  password: yup.string().min(4).max(15).required(),
  confirm: yup.string().oneOf([yup.ref("password"), null]),
});

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });
  const sb = (data) => {
    console.log(data);
    reset();
  };
  return (
    <div className="form">
      <div className="title">Sign Up</div>
      <div className="inputs">
        <form action="" onSubmit={handleSubmit(sb)}>
          <input
            type="text"
            // name="firstname"
            placeholder="First Name..."
            {...register("firstname")}
          />
          <p>{errors.firstname?.message}</p>
          <input
            type="text"
            // name="lastname"
            placeholder="Last Name..."
            {...register("lastname")}
          />
          <p>{errors.lastname?.message}</p>
          <input
            type="text"
            // name="email"
            placeholder="Email..."
            {...register("email")}
          />
          <p>{errors.email?.message}</p>
          <input
            type="number"
            placeholder="Age..."
            {...register("age", { valueAsNumber: true })}
          />
          <p>{errors.age?.message}</p>

          <input
            type="password"
            // name="password"
            placeholder="Password..."
            {...register("password")}
          />
          <p>{errors.password?.message}</p>
          <input
            type="password"
            // name="confrirm"
            placeholder="Confirm password..."
            {...register("confirm")}
          />
          <p>{errors.confirm && "Password must match"}</p>
          <input type="submit" id="submit" />
        </form>
      </div>
    </div>
  );
};

export default Form;
