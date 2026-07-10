import HeroSection from '../components/HeroSection.jsx'
import StatCard from '../components/StatCard.jsx'
import PlantCard from '../components/PlantCard.jsx'
import { Link } from 'react-router-dom' // idi add cheyyi

function Home() {
  const plants = [
    {name: 'Tulsi', location: 'Benz Circle, Amaravati', image: 'https://'},
    {name: 'Curry Leaves', location: 'Guntur Road', image: 'https://imag'},
    {name: 'Money Plant', location: 'MG Road', image: 'https://images.un'}
  ]

  return (
    <div style={{flex: 1, padding: '20px'}}>
      
      {/* Ikkada HeroSection ki project name add chesam */}
      <HeroSection 
        title="🌱 Punarvana" 
        subtitle="Don't Throw Plants. Rescue Them. Find unwanted plants near you" 
      />
      
      {/* Register Button add chesam */}
      <div style={{textAlign: 'center', margin: '20px 0'}}>
        <Link to="/register" style={{
          padding: '12px 30px',
          background: '#2e7d32',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: 'bold',
          fontSize: '16px'
        }}>
          Join Now / Register
        </Link>
        <Link to="/login" style={{
  padding: '12px 30px',
  background: 'white',
  color: '#2e7d32',
  border: '2px solid #2e7d32',
  textDecoration: 'none',
  borderRadius: '8px',
  fontWeight: 'bold',
  fontSize: '16px'
}}>
  Login
</Link>
</div>

      <h2>Our Impact</h2>
      <div style={{display: 'flex', gap: '20px', margin: '20px 0'}}>
        <StatCard number="120" label="Plants Listed" />
        <StatCard number="85" label="Plants Rescued" />
        <StatCard number="40" label="Active Users" />
      </div>

      <h2>Plants Near You</h2>
      <div style={{display: 'flex', gap: '20px', flexWrap: 'wrap'}}>
        {plants.map((plant, index) => (
          <PlantCard key={index} {...plant} />
        ))}
      </div>
    </div>
  )
}

export default Home