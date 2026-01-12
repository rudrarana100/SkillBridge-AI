export default function Roadmap() {
  return (
    <section className="page">
      <h1>Career Roadmap</h1>
      <p>
        Based on AI recruiter analysis, this roadmap helps candidates move from
        <b> resume-ready</b> to <b>hire-ready</b>.
      </p>

      <div className="roadmap">
        <div className="roadmap-card">
          <h3>Week 1: Foundation</h3>
          <ul>
            <li>Strengthen core concepts for target role</li>
            <li>Fix resume structure & clarity</li>
            <li>Revise basic interview questions</li>
          </ul>
        </div>

        <div className="roadmap-card">
          <h3>Week 2: Skill Gaps</h3>
          <ul>
            <li>Work on missing technical skills</li>
            <li>Build 1 small hands-on project</li>
            <li>Practice problem-solving</li>
          </ul>
        </div>

        <div className="roadmap-card">
          <h3>Week 3: Practical Exposure</h3>
          <ul>
            <li>Improve project depth</li>
            <li>Simulate mock interviews</li>
            <li>Optimize resume for ATS</li>
          </ul>
        </div>

        <div className="roadmap-card">
          <h3>Week 4: Hiring Readiness</h3>
          <ul>
            <li>Finalize resume</li>
            <li>Apply to targeted roles</li>
            <li>Refine interview answers</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
