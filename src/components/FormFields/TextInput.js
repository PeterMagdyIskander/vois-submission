export const TextInput = ({ field, register, errors, ...props }) => (
  <div className="form-group">
    <label htmlFor={field.id} className="form-label">
      {field.label} {field.required && <span className="required">*</span>}
    </label>
    <input
      id={field.id}
      type="text"
      className={`form-input ${errors[field.id] ? "error" : ""}`}
      {...register(field.id, {
        required: field.required ? `${field.label} is required` : false,
      })}
      {...props}
    />
    {errors[field.id] && (
      <span className="error-message">{errors[field.id].message}</span>
    )}
  </div>
);
