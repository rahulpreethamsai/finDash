export const loadData = () => {
  const data = localStorage.getItem("transactions");
  return data ? JSON.parse(data) : [];
};

export const saveData = (data) => {
  localStorage.setItem("transactions", JSON.stringify(data));
};