const CrewmateForm = ({ formData, setFormData, onSubmit, submitLabel = "Submit", allowDelete = false, handleDelete = () => {} }) => (
  <form onSubmit={onSubmit}>
    <h2>Crewmate Form</h2>
    <input
      placeholder="Name"
      value={formData.name}
      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
    />
    <div className="radio-group">
        <label>
            <input
            type="radio"
            name="role"
            value="vanguard"
            checked={formData.role === "vanguard"}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
            Vanguard
        </label>
        <label>
            <input
            type="radio"
            name="role"
            value="duelist"
            checked={formData.role === "duelist"}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
            Duelist
        </label>
        <label>
            <input
            type="radio"
            name="role"
            value="strategist"
            checked={formData.role === "strategist"}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
            Strategist
        </label>
    </div>
    <input
      placeholder="Difficulty"
      value={formData.difficulty}
      onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
    />
    <textarea
      placeholder="Description"
      value={formData.description}
      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      rows={3}
      style={{ width: "100%", marginBottom: "1em" }}
    />
    <button type="submit">{submitLabel}</button>
    {allowDelete && (
      <button type="button" onClick={handleDelete} style={{ marginLeft: '1em', backgroundColor: 'red', color: 'white' }}>
        Delete Crewmate
      </button>
    )}
  </form>
);

export default CrewmateForm;
