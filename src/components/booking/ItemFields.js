// ===== Member A (Raphael): the inputs for one item (used once or twice in BookingForm) =====
import { categories } from "../../data/mockData";

const MIN_FAULT_LENGTH = 15;

function ItemFields({ item, index, errors, canRemove, onChange, onRemove }) {
  const prefix = `item-${index}`;
  const faultLength = item.faultDescription.trim().length;

  return (
    <fieldset className="item-fields">
      <legend>Item {index + 1}</legend>
      {canRemove && (
        <button
          type="button"
          className="link-button remove-item"
          onClick={() => onRemove(index)}
        >
          Remove item
        </button>
      )}

      <div className="field-row">
        <div className="field">
          <label htmlFor={`${prefix}-name`}>What is the item?</label>
          <input
            id={`${prefix}-name`}
            type="text"
            placeholder="e.g. Rice cooker"
            value={item.itemName}
            className={errors.itemName ? "invalid" : ""}
            onChange={(e) => onChange(index, "itemName", e.target.value)}
          />
          {errors.itemName && <p className="error">{errors.itemName}</p>}
        </div>

        <div className="field">
          <label htmlFor={`${prefix}-category`}>Repair department</label>
          <select
            id={`${prefix}-category`}
            value={item.categoryId}
            className={errors.categoryId ? "invalid" : ""}
            onChange={(e) => onChange(index, "categoryId", e.target.value)}
          >
            <option value="">Choose a department…</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.icon} {category.name}
              </option>
            ))}
          </select>
          {errors.categoryId && <p className="error">{errors.categoryId}</p>}
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${prefix}-fault`}>What's wrong with it?</label>
        <textarea
          id={`${prefix}-fault`}
          rows="3"
          placeholder="e.g. Turns on but doesn't heat up"
          value={item.faultDescription}
          className={errors.faultDescription ? "invalid" : ""}
          onChange={(e) =>
            onChange(index, "faultDescription", e.target.value)
          }
        />
        {errors.faultDescription ? (
          <p className="error">{errors.faultDescription}</p>
        ) : (
          faultLength < MIN_FAULT_LENGTH && (
            <p className="field-help">
              {MIN_FAULT_LENGTH - faultLength} more characters needed
            </p>
          )
        )}
      </div>

      <div className="field field-narrow">
        <label htmlFor={`${prefix}-weight`}>Estimated weight (kg)</label>
        <input
          id={`${prefix}-weight`}
          type="number"
          step="0.1"
          min="0"
          placeholder="e.g. 2.5"
          value={item.estWeightKg}
          className={errors.estWeightKg ? "invalid" : ""}
          onChange={(e) => onChange(index, "estWeightKg", e.target.value)}
        />
        {errors.estWeightKg ? (
          <p className="error">{errors.estWeightKg}</p>
        ) : (
          <p className="field-help">
            Used to count how much waste we keep out of the bin.
          </p>
        )}
      </div>
    </fieldset>
  );
}

export default ItemFields;
