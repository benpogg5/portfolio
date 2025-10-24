import { useState } from "react";

const FilterOption = ({filter}) => {
  const [isChecked, setCheckStatus] = useState(false);

  const handleChange = () => {
    setCheckStatus(!isChecked);
  }

  return(
    <label htmlFor={filter.id} className={`filter ${isChecked ? "checked" : ""}`}>

      <input type="checkbox" id={filter.id} className="check" onChange={handleChange} />
      <img src={filter.image} alt={filter.name} className="icon" />

    </label>
  )
}

export default FilterOption;
