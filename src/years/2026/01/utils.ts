function frequencyMap(inputNumbers: string[]) {
  return inputNumbers.reduce(
    (accumulator, currentValue) => {
      const count = accumulator[currentValue];

      if (currentValue == "") {
        return accumulator;
      }
      if (count == undefined) {
        return {
          [currentValue]: 1,
          ...accumulator,
        };
      } else {
        return {
          ...accumulator,
          [currentValue]: count + 1,
        };
      }
    },
    {} as Record<string, number>,
  );
}

export { frequencyMap };
