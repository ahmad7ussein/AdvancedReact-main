import { useCallback, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";

function useForm({ initialValues, validate, onSubmit, asyncValidate }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const runId = useRef(0);
  const asyncTimer = useRef(null);

  const runValidation = useCallback(
    async nextValues => {
      const currentRun = ++runId.current;
      const syncErrors = validate ? validate(nextValues) : {};
      let asyncErrors = {};
      if (asyncValidate) {
        asyncErrors = await asyncValidate(nextValues);
      }
      if (currentRun !== runId.current) return null;
      const merged = { ...syncErrors, ...asyncErrors };
      setErrors(merged);
      return merged;
    },
    [validate, asyncValidate]
  );

  const handleChange = event => {
    const { name, value } = event.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = event => {
    const { name } = event.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    if (asyncValidate) {
      clearTimeout(asyncTimer.current);
      asyncTimer.current = setTimeout(() => {
        runValidation({ ...values, [name]: event.target.value });
      }, 300);
    }
  };

  const handleSubmit = async event => {
    event.preventDefault();
    const mergedErrors = await runValidation(values);
    if (mergedErrors && Object.keys(mergedErrors).length === 0) {
      onSubmit(values);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset
  };
}

export default function AdvancedFormDemo() {
  const [submitted, setSubmitted] = useState(null);

  const form = useForm({
    initialValues: { name: "", email: "" },
    validate: values => {
      const errors = {};
      if (!values.name) errors.name = "Name is required";
      if (!values.email) errors.email = "Email is required";
      return errors;
    },
    asyncValidate: values =>
      new Promise(resolve => {
        setTimeout(() => {
          if (values.email && !values.email.includes("@")) {
            resolve({ email: "Email must include @" });
          } else {
            resolve({});
          }
        }, 400);
      }),
    onSubmit: values => setSubmitted(values)
  });

  return (
    <Panel
      title="3. Advanced Form Hook"
      requirements={[
        "values/errors/touched + handlers",
        "Async validation with race prevention",
        "Reset without reload"
      ]}
      onReset={() => {
        form.reset();
        setSubmitted(null);
      }}
    >
      <form className="demo-grid" onSubmit={form.handleSubmit}>
        <label className="demo-grid">
          Name
          <input
            name="name"
            value={form.values.name}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
          />
          {form.touched.name && form.errors.name ? (
            <small>{form.errors.name}</small>
          ) : null}
        </label>
        <label className="demo-grid">
          Email
          <input
            name="email"
            value={form.values.email}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
          />
          {form.touched.email && form.errors.email ? (
            <small>{form.errors.email}</small>
          ) : null}
        </label>
        <button type="submit">Submit</button>
      </form>
      {submitted ? (
        <div className="card">Submitted: {JSON.stringify(submitted)}</div>
      ) : null}
    </Panel>
  );
}
