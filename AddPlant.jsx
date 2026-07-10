import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddPlant() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    image: '', // ikkada image base64 string save avthundi
    type: 'Donate',
    price: '',
    location: 'Vijayawada',
    note: ''
  });
  const [preview, setPreview] = useState(null); // preview kosam
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
    setError('');
  }

  // ee function kothaga add chesam - photo upload kosam
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if(file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({...formData, image: reader.result}); // base64 ga convert
        setPreview(reader.result); // preview chupinchadaniki
      };
      reader.readAsDataURL(file);
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if(formData.type === 'Sell') {
      if(!formData.price) {
        setError('Sell kosam Price compulsory');
        return;
      }
      if(Number(formData.price) > 60) {
        setError('Selling price ₹60 kanna ekkuva undakudadu - Punarvana Rule');
        return;
      }
    }

    if(!formData.name ||!formData.image) {
      setError('Plant Name and Photo compulsory');
      return;
    }

    const existingPlants = JSON.parse(localStorage.getItem('plants')) || [];
    const newPlant = {...formData, id: Date.now()};
    localStorage.setItem('plants', JSON.stringify([...existingPlants, newPlant]));

    alert('Plant successfully added! 🌱');
    navigate('/plants');
  }

  return (
    <div style={{padding: '40px 20px', background: '#f1f8e9', minHeight: '80vh'}}>
      <div style={{maxWidth: '600px', margin: '0 auto', background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}>
        <h2 style={{textAlign: 'center', color: '#2e7d32', marginBottom: '20px'}}>Add a Plant for Rescue 🌱</h2>
        <p style={{textAlign: 'center', color: 'red', fontSize: '13px', marginBottom: '20px'}}>
          *Note: If Selling, max price is ₹60*
        </p>

        {error && <p style={{color: 'red', textAlign: 'center', background: '#ffebee', padding: '10px', borderRadius: '8px'}}>{error}</p>}

        <form onSubmit={handleSubmit}>

          <label style={{fontWeight: 'bold', color: '#333'}}>Plant Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Ex: Money Plant" required
            style={{width: '100%', padding: '10px', margin: '8px 0 15px 0', border: '1px solid #ccc', borderRadius: '8px'}} />

          {/* IMAGE UPLOAD PART - IKKADA CHANGE CHESAM */}
          <label style={{fontWeight: 'bold', color: '#333'}}>Upload Plant Photo *</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} required
            style={{width: '100%', padding: '10px', margin: '8px 0 15px 0', border: '1px solid #ccc', borderRadius: '8px', background: '#f5f5f5'}} />

          {/* Preview chupisthundi */}
          {preview && (
            <img src={preview} alt="preview" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '15px', border: '2px solid #2e7d32'}} />
          )}

          <label style={{fontWeight: 'bold', color: '#333'}}>Type *</label>
          <select name="type" value={formData.type} onChange={handleChange}
            style={{width: '100%', padding: '10px', margin: '8px 0 15px 0', border: '1px solid #ccc', borderRadius: '8px'}}>
            <option value="Donate">Donate - Free</option>
            <option value="Exchange">Exchange</option>
            <option value="Sell">Sell - Max ₹60</option>
          </select>

          {formData.type === 'Sell' && (
            <>
              <label style={{fontWeight: 'bold', color: '#333'}}>Price ₹ *</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Max 60" max="60"
                style={{width: '100%', padding: '10px', margin: '8px 0 15px 0', border: '1px solid #ccc', borderRadius: '8px'}} />
            </>
          )}

          <label style={{fontWeight: 'bold', color: '#333'}}>Location</label>
          <input type="text" name="location" value={formData.location} onChange={handleChange}
            style={{width: '100%', padding: '10px', margin: '8px 0 15px 0', border: '1px solid #ccc', borderRadius: '8px'}} />

          <label style={{fontWeight: 'bold', color: '#333'}}>Note for Adopter</label>
          <textarea name="note" value={formData.note} onChange={handleChange} placeholder="Ex: No space at home, Free with pot"
            style={{width: '100%', padding: '10px', margin: '8px 0 15px 0', border: '1px solid #ccc', borderRadius: '8px', height: '80px'}} />

          <button type="submit"
            style={{width: '100%', padding: '12px', background: '#2e7d32', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'}}>
            Post Plant
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPlant;