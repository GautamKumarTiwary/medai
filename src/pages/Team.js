function Team() {
  const members = [
    {
      name: "Gautam Kumar Tiwary",
      roll: "202220311",
      img: "/images/gautam.jpeg"
    },
    {
      name: "Rudra Prasad Sahoo",
      roll: "202220279",
      img: "/images/rudra.jpeg"
    },
    {
      name: "Parmeshwar Tripathy",
      roll: "202224318",
      img: "/images/para.jpeg"
    },
    {
      name: "Om Swaroop",
      roll: "202220278",
      img: "/images/om.jpeg"
    }
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h2 className="text-3xl text-pink-700 font-bold mb-8 text-center">
        Team Members
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

        {members.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-4 text-center hover:scale-105 transition"
          >
            {/* IMAGE */}
            <img
              src={member.img}
              alt={member.name}
              className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-pink-200 mb-3"
            />

            {/* NAME */}
            <h3 className="font-semibold text-lg text-gray-800">
              {member.name}
            </h3>

            {/* ROLE */}
            <p className="text-sm text-pink-600">
              {member.role}
            </p>

            {/* ROLL */}
            <p className="text-xs text-gray-500 mt-1">
              Roll No: {member.roll}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Team;