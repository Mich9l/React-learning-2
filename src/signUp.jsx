import { useState } from "react";
import Input from "./Input";

function SignUp({ onSubmit }) {
    const [form, setForm] = useState({
        name: "",
        username: "",
        email: "",
        gender: "",
        password: "",
        repeatPassword: "",
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(form);
    }

    return (
        <div className="form-container">
            <h2>Sign up</h2>

            <form onSubmit={handleSubmit}>
                <Input
                    name="name"
                    placeholder="Имя"
                    value={form.name}
                    onChange={handleChange}
                />

                <Input
                    name="username"
                    placeholder="Ник"
                    icon="@"
                    value={form.username}
                    onChange={handleChange}
                />

                <Input
                    type="email"
                    name="email"
                    placeholder="Почта"
                    value={form.email}
                    onChange={handleChange}
                />

                <div>
                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="male"
                            onChange={handleChange}
                        />
                        Мужской
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="female"
                            onChange={handleChange}
                        />
                        Женский
                    </label>
                </div>

                <Input
                    type="password"
                    name="password"
                    placeholder="Пароль"
                    value={form.password}
                    onChange={handleChange}
                />

                <Input
                    type="password"
                    name="repeatPassword"
                    placeholder="Повторите пароль"
                    value={form.repeatPassword}
                    onChange={handleChange}
                />

                <button type="submit">Зарегистрироваться</button>
            </form>
        </div>
    );
}

export default SignUp;
