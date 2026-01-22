function parseQueryString(queryString) {
  const queryParams = {};

  if (!queryString || queryString.length === 0) {
    return queryParams;
  }

  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    const indexOfEquals = pair.indexOf("=");

    // No "=" → skip invalid pair
    if (indexOfEquals === -1) {
      continue;
    }

    const key = pair.slice(0, indexOfEquals);
    const value = pair.slice(indexOfEquals + 1);

    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
