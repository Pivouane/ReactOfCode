import { YEARS } from "../years";
import { useParams } from "react-router";
import NotFound from "./NotFound";

function Challenge() {
  const { year, day } = useParams();

  if (!year || !day) return <NotFound />;

  const challenge = YEARS[year].challenges[day];

  if (!challenge) return <NotFound />;

  return (
    <>
      <a href="/">go back</a>
      {challenge()};
    </>
  );
}

export default Challenge;
