function parseQueryString(queryString) {
  const queryParams = {};
  if (!queryString || queryString.length === 0) {
    return queryParams;
  }

  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    const firstEqualsIndex = pair.indexOf("=");

    if (firstEqualsIndex !== -1) {
      const key = pair.slice(0, firstEqualsIndex);
      const value = pair.slice(firstEqualsIndex + 1);
      queryParams[key] = value;
    } else {
      queryParams[pair] = "";
    }
  }

  return queryParams;
}

module.exports = parseQueryString;
