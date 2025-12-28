import { useState } from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";

function App() {
    //итоговая версия регистрации
    const [form, setForm] = useState("login");

    return (
        <div>
            {form === "login" ? (
                <SignIn onSubmit={(data) => console.log("LOGIN", data)} />
            ) : (
                <SignUp onSubmit={(data) => console.log("SIGNUP", data)} />
            )}

            <button onClick={() => setForm(form === "login" ? "signup" : "login")}>
                Переключить форму
            </button>
        </div>
    );
}

export default App;
