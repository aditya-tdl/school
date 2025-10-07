import { Box, Grid, Typography } from "@mui/material";
import Content1 from "../assets/5675.jpg";
import Content2 from "../assets/10861.jpg";
import Content3 from "../assets/445923-PF89QQ-916.jpg";
import Content4 from "../assets/real_time_update.png";
import Content5 from "../assets/school_profile.png";
// "https://img.freepik.com/free-vector/teachers-concept-illustration_114360-5123.jpg"
// "https://img.freepik.com/free-vector/school-management-system-concept-illustration_114360-7626.jpg"
//  "https://img.freepik.com/free-vector/location-tracking-concept-illustration_114360-4448.jpg"
const content = [
  {
    title: "Dual User Roles: Teacher & School Admin",
    desc:
      "The system supports two main user types — Teachers and School Admins. Each has tailored permissions and dashboards for seamless school operations.",
    image: Content1
  },
  {
    title: "Teacher Panel: Manage Students Effectively",
    desc:
      "Teachers can add students, view profile cards, download admin cards, and update student information including parent contact details — all from one intuitive interface.",
    image: Content2
  },
  {
    title: "Pickup Management for Parents",
    desc:
      "Parents can update their child's pickup status in real time using the mobile panel. Status options include: 'Not Yet Arrived' (default), 'Arrived', and 'Picked Up'.",
    image: Content3
  },
  {
    title: "Real-Time Status Updates for Parents",
    desc:
      "Teachers can mark students as 'In Class' or 'Released'. Parents see these status updates immediately, enabling smoother handovers and better communication.",
    image: Content4
  },
  {
    title: "Admin Panel: Manage School & Staff",
    desc:
      "School Admins can add and manage teachers, view student databases, and access all profile information. Efficiently control your institution’s ecosystem from a central panel.",
    image:
      "https://img.freepik.com/free-vector/admin-panel-concept-illustration_114360-4291.jpg"
  },
  {
    title: "School Profile Overview",
    desc:
      "Admins can view and update the school profile including: school name, principal name, contact number, email address, and physical location — all in one place.",
    image: Content5
  }
];

export default function HeroSection() {
  return (
    <Box
      sx={{
        px: { xs: 2, md: 4 },
        py: 8,
        width: "100%",
        background: "linear-gradient(to right, #a8e063, #ffffff)"
      }}
    >
      <Grid container spacing={6}>
        {content.map((item, i) => {
          const isEven = i % 2 === 1;

          return (
            <Grid
              key={i}
              container
              spacing={4}
              direction={{
                xs: "column",
                md: isEven ? "row-reverse" : "row"
              }}
              alignItems="center"
              sx={{ width: "100%", mb: 6 }}
            >
              {/* Text */}
              <Grid item xs={12} md={5} sx={{ flexGrow: 1 }}>
                <Box sx={{ pr: { md: 4 } }}>
                  <Typography variant="h5" fontWeight="bold" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography
                    color="text.secondary"
                    sx={{
                      width: { xs: 280, md: 600 },
                      fontSize: "20px",
                      whiteSpace: "normal",
                      wordWrap: "break-word",
                      overflowWrap: "break-word",
                      wordBreak: "break-word", // for aggressive wrapping on long strings
                      fontFamily: "Montserrat,sans-serif"
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Box>
              </Grid>

              {/* Image */}
              <Grid item xs={12} md={7} sx={{ flexGrow: 1 }}>
                <Box
                  component="img"
                  src={item.image}
                  alt={item.title}
                  sx={{
                    width: "100%",
                    height: { xs: 300, md: 380 },
                    objectFit: "cover",
                    borderRadius: 2
                  }}
                />
              </Grid>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
3;
