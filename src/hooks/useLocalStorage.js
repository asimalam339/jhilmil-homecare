import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const saved = localStorage.getItem(key);
  const [value, setValue] = useState(saved ? JSON.parse(saved) : initialValue);

  function setAndSave(newVal) {
    setValue(newVal);
    localStorage.setItem(key, JSON.stringify(newVal));
  }

  return [value, setAndSave];
}
