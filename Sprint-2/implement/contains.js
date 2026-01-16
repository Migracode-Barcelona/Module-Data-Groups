function contains(obj, propertyName) {
  if (typeof obj !== "object" || obj === null || Array.isArray(obj)) {
    return false;
  }

  return Object.hasOwn(obj, propertyName);
}
