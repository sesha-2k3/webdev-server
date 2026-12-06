import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  const findEnrollmentsForUser = async (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      uid = currentUser._id;
    }
    const enrollments = await dao.findEnrollmentsForUser(uid);
    res.json(enrollments);
  };
  const findEnrollmentsForCourse = async (req, res) => {
    const { cid } = req.params;
    const enrollments = await dao.findEnrollmentsForCourse(cid);
    res.json(enrollments);
  };
  app.get("/api/users/:uid/enrollments", findEnrollmentsForUser);
  app.get("/api/courses/:cid/enrollments", findEnrollmentsForCourse);
}
