const getFromStorage = (storageKey) => {
  if (!localStorage.getItem(storageKey)) {
    return [];
  }
  return JSON.parse(localStorage.getItem(storageKey));
};

const writeToStorage = (storageItem, storageKey) => {
  const storageValue = getFromStorage(storageKey);
  storageValue.push(storageItem);
  localStorage.setItem(storageKey, JSON.stringify(storageValue));
};
