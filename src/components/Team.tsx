interface TeamMember {
  id: number;
  name: string;
  department: string;
  designation?: string;
  credentials?: string;
}

const teamMembers: TeamMember[] = [
  // Resident Dental Surgeons
  { id: 1,  name: "Dr. Kavya T P",      department: "Resident Dental Surgeons", credentials: "BDS (Executive Director)" },
  { id: 2,  name: "Dr. Risna Rafi",     department: "Resident Dental Surgeons", credentials: "BDS" },
  { id: 3,  name: "Dr. Risni Noushad",  department: "Resident Dental Surgeons", credentials: "BDS" },
  { id: 4,  name: "Dr. Sonnet Ramesh",  department: "Resident Dental Surgeons", credentials: "BDS" },
  { id: 5,  name: "Dr. Dhiya Zainaba", department: "Resident Dental Surgeons", credentials: "BDS" },
  { id: 20, name: "Dr. Kiran",          department: "Resident Dental Surgeons", credentials: "BDS" },
  { id: 22, name: "Dr. Sreelekshmi",    department: "Resident Dental Surgeons", credentials: "BDS" },

  // Prosthodontics & Implantology
  { id: 6,  name: "Prof. Dr. Shajahan P. A",   department: "Prosthodontics & Implantology", credentials: "BDS, MDS" },
  { id: 7,  name: "Prof. Dr. Ranjith Kalliyath", department: "Prosthodontics & Implantology", credentials: "BDS, MDS" },
  { id: 8,  name: "Prof. Dr. Justin Mathew",    department: "Prosthodontics & Implantology", credentials: "BDS, MDS" },

  // Endodontics
  { id: 9,  name: "Prof. Dr. Sonu",  department: "Endodontics", credentials: "BDS, MDS" },
  { id: 10, name: "Dr. Vishnu",      department: "Endodontics", credentials: "BDS, MDS" },

  // Orthodontics
  { id: 11, name: "Dr. Lakshmi", department: "Orthodontics", credentials: "BDS, MDS" },

  // Pedodontics
  { id: 12, name: "Dr. Anju", department: "Pedodontics", credentials: "BDS, MDS" },
  { id: 13, name: "Dr. Arya", department: "Pedodontics", credentials: "BDS, MDS" },

  // Oral & Maxillofacial Surgery
  { id: 15, name: "Dr. Parvathy", department: "Oral & Maxillofacial Surgery", credentials: "BDS, MDS" },

  // Periodontics
  { id: 16, name: "Dr. Joseph Thachil", department: "Periodontics", credentials: "BDS, MDS" },
  { id: 17, name: "Dr. Ajith",          department: "Periodontics", credentials: "BDS, MDS" },

  // Oral Medicine & Radiology
  { id: 18, name: "Dr. Ganesh", department: "Oral Medicine & Radiology", designation: "Oral Cancer Specialist", credentials: "BDS, MDS" },

  // Administration
  { id: 19, name: "Saleena Ibrahim", department: "Clinic Operations", credentials: "BSC, MBA" },
];

const getRoleText = (member: TeamMember) => {
  if (member.designation && member.credentials) {
    return `${member.designation} · ${member.credentials}`;
  }
  return member.designation ?? member.credentials ?? "";
};

const groupByDepartment = (members: TeamMember[]) => {
  const order: string[] = [];
  const map: Record<string, TeamMember[]> = {};
  members.forEach((member) => {
    if (!map[member.department]) {
      map[member.department] = [];
      order.push(member.department);
    }
    map[member.department].push(member);
  });
  return { order, map };
};

// Initials avatar colour cycling
const avatarColors = [
  "from-primary/80 to-amber-600/80",
  "from-blue-500/60 to-indigo-600/60",
  "from-emerald-500/60 to-teal-600/60",
  "from-violet-500/60 to-purple-600/60",
  "from-rose-500/60 to-pink-600/60",
];

const Team = () => {
  const { order, map } = groupByDepartment(teamMembers);

  return (
    <section id="team" className="py-24 bg-background">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-xs uppercase tracking-widest">
            Our Specialists
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-muted-foreground">
            A dedicated team of specialized dentists and healthcare professionals committed to your oral health.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {order.map((department, deptIdx) => (
            <div
              key={department}
              className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
            >
              {/* Department header */}
              <div className="px-6 py-4 bg-gradient-to-r from-primary/10 to-transparent border-b border-border/60">
                <h3 className="font-bold text-foreground text-base tracking-wide">
                  {department}
                </h3>
                <p className="text-xs text-primary mt-0.5">
                  {map[department].length} {map[department].length === 1 ? "Specialist" : "Specialists"}
                </p>
              </div>

              {/* Members list */}
              <div className="divide-y divide-border/40">
                {map[department].map((member, mIdx) => {
                  const initials = member.name
                    .replace("Prof. ", "")
                    .replace("Dr. ", "")
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("");
                  const colorClass = avatarColors[(deptIdx + mIdx) % avatarColors.length];
                  return (
                    <div key={member.id} className="flex items-center gap-4 px-6 py-4">
                      {/* Avatar */}
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                      >
                        {initials}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground leading-tight">
                          {member.name}
                        </p>
                        {getRoleText(member) && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {getRoleText(member)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
