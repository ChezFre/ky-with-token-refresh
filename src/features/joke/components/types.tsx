import { useTypes } from "../api/use-types.query";

export const Types = () => {
  const { data } = useTypes();

  return (
    <ul>
      {data?.map((type) => (
        <li key={type}>{type}</li>
      ))}
    </ul>
  );
};
