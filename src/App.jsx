import { useState } from "react";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState(null);

  const calculateBMI = (e) => {
    e.preventDefault();

    if (!weight || !height || weight <= 0 || height <= 0) {
      setResult({ error: true });
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (
      weight / (heightInMeters * heightInMeters)
    ).toFixed(2);

    let category = "";
    let color = "";

    if (bmiValue < 18.5) {
      category = "Underweight";
      color = "warning";
    } else if (bmiValue < 25) {
      category = "Normal";
      color = "success";
    } else if (bmiValue < 30) {
      category = "Overweight";
      color = "warning";
    } else {
      category = "Obese";
      color = "danger";
    }

    setResult({
      bmi: bmiValue,
      category,
      color,
      error: false,
    });
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "#f4f6f9" }}
    >
      <div
        className="card shadow-lg border-0 w-100"
        style={{ maxWidth: "760px" }}
      >

        {/* Header */}
        <div
          className="text-white text-center py-4"
          style={{
            background: "linear-gradient(135deg, #1d3557, #457b9d)",
          }}
        >
          <h2 className="fw-bold mb-1">BMI Calculator</h2>
          <p className="mb-0 opacity-75">
            Body Mass Index – Health Assessment Tool
          </p>
        </div>

        {/* Body */}
        <div className="card-body px-5 py-4">
          <form onSubmit={calculateBMI}>
            <div className="row g-4">
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  placeholder="e.g. 72"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Height (cm)
                </label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  placeholder="e.g. 175"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 mt-4 fw-semibold"
            >
              Calculate BMI
            </button>
          </form>

          {result && !result.error && (
            <div
              className={`alert alert-${result.color} text-center mt-4`}
            >
              <h4 className="fw-bold mb-1">
                BMI: {result.bmi}
              </h4>
              <p className="mb-0 fs-5">
                {result.category}
              </p>
            </div>
          )}

          {result && result.error && (
            <div className="alert alert-danger text-center mt-4">
              Please enter valid height and weight
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center py-3 bg-light text-muted small">
          © 2026 HealthTech Solutions • Secure • Professional
        </div>

      </div>
    </div>
  );
}

export default App;
