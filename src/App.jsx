import './App.css'
import MemberCard from './MemberCard'

const team = [
  { id: 1, name: "Raj", role: "Developer", online: true },
  { id: 2, name: "Ravi", role: "Teacher", online: false },
  { id: 3, name: "Shyam", role: "Pilot", online: true },
  { id: 4, name: "Sownd", role: "Police", online: false },
  { id: 5, name: "Anna", role: "Driver", online: false },
];

function App() {
  const onlineCount = team.filter((m) => m.online).length;
  return (
    <div>
      <h1>
        TEAM STATUS
      </h1>
      <p>{onlineCount} of {team.length} online</p>{
        team.map((m) => (
          <MemberCard key={m.id} name={m.name} role={m.role} online={m.online} />
        ))}
    </div>
  )
}

export default App;
