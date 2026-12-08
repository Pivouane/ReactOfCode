import { frequencyMap } from "./utils";

import demoInput from "./input.txt?raw";

function Challenge01() {
  const numbers = demoInput.split("\n");
  const frequencies = Object.entries(frequencyMap(numbers));
  const sortedFrequencies = frequencies.sort(([_1, freq1], [_2, freq2]) => freq1 - freq2);

  return (
    <>
      <span>Challenge one gives a list of numbers :</span>
      <p>{numbers.join(" ")}</p>

      <span>If we sort them correctly we get :</span>

      <p>{numbers.sort().join(" ")}</p>

      <span>Counting occurences of these numbers gives us a map of frequencies:</span>

      <span
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "1ch",
        }}
      >
        {frequencies.map(([value, freq], index) => (
          <div
            key={"example01-" + index}
            style={{
              display: "grid",
              gridTemplateRows: "auto",
            }}
          >
            {/* {Array.from({length: freq}, (_, i) => <p key={`${i}-${value}`}>{value}</p>)} */}
            <p
              style={{
                textDecoration: "underline",
              }}
            >
              {Array.from({ length: freq }, () => value).join(" ")}
            </p>
            <p
              style={{
                justifySelf: "center",
              }}
            >
              {freq}
            </p>
          </div>
        ))}
      </span>

      <span>We can sort these frequencies :</span>

      <span
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "1ch",
        }}
      >
        {sortedFrequencies.map(([value, freq], index) => (
          <div
            key={"example02-" + index}
            style={{
              display: "grid",
              gridTemplateRows: "auto",
            }}
          >
            {/* {Array.from({length: freq}, (_, i) => <p key={`${i}-${value}`}>{value}</p>)} */}
            <p
              style={{
                textDecoration: "underline",
              }}
            >
              {Array.from({ length: freq }, () => value).join(" ")}
            </p>
            <p
              style={{
                justifySelf: "center",
              }}
            >
              {freq}
            </p>
          </div>
        ))}
      </span>
      <span>That obviously gives us the three most present values :</span>

      <span
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "1ch",
        }}
      >
        {sortedFrequencies.slice(-3).map(([value, freq], index) => (
          <div
            key={"example03-" + index}
            style={{
              display: "grid",
              gridTemplateRows: "auto",
            }}
          >
            <p
              style={{
                textDecoration: "underline",
              }}
            >
              {Array.from({ length: freq }, () => value).join(" ")}
            </p>
            *
            <p
              style={{
                justifySelf: "center",
              }}
            >
              {freq * Number(value)}
            </p>
          </div>
        ))}
      </span>

      <span>And the three least</span>

      <span
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "1ch",
        }}
      >
        {sortedFrequencies.slice(0, 3).map(([value, freq], index) => (
          <div
            key={"example04-" + index}
            style={{
              display: "grid",
              gridTemplateRows: "auto",
            }}
          >
            <p
              style={{
                textDecoration: "underline",
              }}
            >
              {Array.from({ length: freq }, () => value).join(" ")}
            </p>
            <p
              style={{
                justifySelf: "center",
              }}
            >
              {freq}
            </p>
          </div>
        ))}
      </span>
    </>
  );
}

export default Challenge01;
