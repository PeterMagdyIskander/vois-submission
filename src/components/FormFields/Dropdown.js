export const Dropdown = ({ field, register, errors }) => (
  <div className="form-group">
    <label htmlFor={field.id} className="form-label">
      {field.label} {field.required && <span className="required">*</span>}
    </label>
    <select
      id={field.id}
      className={`form-select ${errors[field.id] ? 'error' : ''}`}
      {...register(field.id, { 
        required: field.required ? `${field.label} is required` : false 
      })}
    >
      <option value="">Select {field.label}</option>
      {field.options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    {errors[field.id] && (
      <span className="error-message">{errors[field.id].message}</span>
    )}
  </div>
);