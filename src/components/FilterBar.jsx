import FilterOption from "./FilterOption";

const FilterBar = () => {

  const filters = [
    {
      id: "javascript",
      name: "Javascript",
      image: "/assets/icons/javascript.svg",
    },
    {
      id: "react",
      name: "React",
      image: "/assets/icons/react.svg",
    }
  ]

  return (
    <div className="filter-bar">
      {filters.map(
        filter => <FilterOption key={filter.id} filter={filter} />
      )}
    </div>
  );
};

export default FilterBar;
