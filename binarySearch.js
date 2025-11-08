// utils/binarySearch.js

// Single binary search (for one value)
export function binarySearch(array, target, key) {
  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const midValue = key ? array[mid][key] : array[mid];

    if (midValue === target) {
      return mid;
    } else if (midValue < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1; // Not found
}

// Multiple search — finds all items matching the target value
export function binarySearchMultiple(array, target, key) {
  const result = [];
  let index = binarySearch(array, target, key);

  if (index === -1) return result;

  // Search backward for duplicates
  let i = index - 1;
  while (i >= 0 && (key ? array[i][key] : array[i]) === target) {
    result.push(array[i]);
    i--;
  }

  // Include the found one
  result.push(array[index]);

  // Search forward for duplicates
  i = index + 1;
  while (i < array.length && (key ? array[i][key] : array[i]) === target) {
    result.push(array[i]);
    i++;
  }

  return result;
}
