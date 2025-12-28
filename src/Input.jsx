function Input({ label, icon, ...props }) {
    return (
        <div className="form-control">
            {label && <label>{label}</label>}

            <div className="input-wrapper">
                {icon && <span className="icon">{icon}</span>}
                <input className="input" {...props} />
            </div>
        </div>
    );
}

export default Input;
