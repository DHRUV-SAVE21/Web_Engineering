import Card from "./Card";

const courseList = [
  { title: "HTML and CSS", description: "Build semantic pages and responsive layouts." },
  { title: "JavaScript", description: "Learn modern JS for interactive interfaces." },
  { title: "React", description: "Create scalable component-based applications." }
];

function Courses() {
  return (
    <section>
      <h2>Courses</h2>
      <div className="section-grid">
        {courseList.map((course) => (
          <Card key={course.title} title={course.title} description={course.description} />
        ))}
      </div>
    </section>
  );
}

export default Courses;
