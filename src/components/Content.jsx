import Box from "./Box.jsx";

function Content({ subjectCode }) {
  return (
    <div className="content">
      <Box subjectCode={subjectCode} />
    </div>
  );
}

export default Content;
