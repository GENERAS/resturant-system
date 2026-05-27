// import React, { useState, useEffect } from 'react'

// function FoodManagement({ token }) {
//   const [foods, setFoods] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')
//   const [editingFood, setEditingFood] = useState(null)
//   const [formData, setFormData] = useState({
//     name: '',
//     price: ''
//   })

//   useEffect(() => {
//     fetchFoods()
//   }, [])

//   const fetchFoods = async () => {
//     try {
//       const response = await fetch('http://localhost:7000/api/food/getall', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       })

//       if (response.ok) {
//         const data = await response.json()
//         setFoods(data)
//       } else {
//         setError('Failed to fetch foods')
//       }
//     } catch (err) {
//       setError('Network error')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleAddFood = async (e) => {
//     e.preventDefault()
//     try {
//       const response = await fetch('http://localhost:7000/api/food/reg', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(formData)
//       })

//       if (response.ok) {
//         setFormData({ name: '', price: '' })
//         fetchFoods()
//         setError('')
//       } else {
//         setError('Failed to add food')
//       }
//     } catch (err) {
//       setError('Network error')
//     }
//   }

//   const handleUpdateFood = async (e) => {
//     e.preventDefault()
//     try {
//       const response = await fetch(`http://localhost:7000/api/food/update/${editingFood.id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(formData)
//       })

//       if (response.ok) {
//         setEditingFood(null)
//         setFormData({ name: '', price: '' })
//         fetchFoods()
//         setError('')
//       } else {
//         setError('Failed to update food')
//       }
//     } catch (err) {
//       setError('Network error')
//     }
//   }

//   const handleDeleteFood = async (id) => {
//     if (window.confirm('Are you sure you want to delete this food item?')) {
//       try {
//         const response = await fetch(`http://localhost:7000/api/food/delete/${id}`, {
//           method: 'DELETE',
//           headers: {
//             'Authorization': `Bearer ${token}`
//           }
//         })

//         if (response.ok) {
//           fetchFoods()
//           setError('')
//         } else {
//           setError('Failed to delete food')
//         }
//       } catch (err) {
//         setError('Network error')
//       }
//     }
//   }

//   const startEdit = (food) => {
//     setEditingFood(food)
//     setFormData({
//       name: food.name,
//       price: food.price
//     })
//   }

//   const cancelEdit = () => {
//     setEditingFood(null)
//     setFormData({ name: '', price: '' })
//   }

//   if (loading) {
//     return <div className="text-center py-8">Loading...</div>
//   }

//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-6 text-gray-800">Food Management</h2>
      
//       {error && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 mb-4 rounded">
//           {error}
//         </div>
//       )}
      
//       {/* Add/Edit Form */}
//       <div className="bg-white border border-gray-300 rounded p-6 mb-6">
//         <h3 className="text-lg font-semibold mb-4 text-gray-800">
//           {editingFood ? 'Edit Food Item' : 'Add New Food Item'}
//         </h3>
        
//         <form onSubmit={editingFood ? handleUpdateFood : handleAddFood}>
//           <div className="mb-4">
//             <label className="block text-gray-700 mb-2">Name</label>
//             <input
//               type="text"
//               value={formData.name}
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//               className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
//               required
//             />
//           </div>
          
//           <div className="mb-4">
//             <label className="block text-gray-700 mb-2">Price</label>
//             <input
//               type="number"
//               step="0.01"
//               value={formData.price}
//               onChange={(e) => setFormData({ ...formData, price: e.target.value })}
//               className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
//               required
//             />
//           </div>
          
//           <div className="flex space-x-2">
//             <button
//               type="submit"
//               className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
//             >
//               {editingFood ? 'Update' : 'Add'} Food
//             </button>
            
//             {editingFood && (
//               <button
//                 type="button"
//                 onClick={cancelEdit}
//                 className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-400"
//               >
//                 Cancel
//               </button>
//             )}
//           </div>
//         </form>
//       </div>
      
//       {/* Food List */}
//       <div className="bg-white border border-gray-300 rounded overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-gray-100 border-b border-gray-300">
//             <tr>
//               <th className="px-4 py-3 text-left text-gray-700">ID</th>
//               <th className="px-4 py-3 text-left text-gray-700">Name</th>
//               <th className="px-4 py-3 text-left text-gray-700">Price</th>
//               <th className="px-4 py-3 text-left text-gray-700">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {foods.length === 0 ? (
//               <tr>
//                 <td colSpan="4" className="px-4 py-8 text-center text-gray-500">
//                   No food items found
//                 </td>
//               </tr>
//             ) : (
//               foods.map((food) => (
//                 <tr key={food.id} className="border-b border-gray-200 hover:bg-gray-50">
//                   <td className="px-4 py-3 text-gray-700">{food.id}</td>
//                   <td className="px-4 py-3 text-gray-700">{food.name}</td>
//                   <td className="px-4 py-3 text-gray-700">${parseFloat(food.price).toFixed(2)}</td>
//                   <td className="px-4 py-3">
//                     <div className="flex space-x-2">
//                       <button
//                         onClick={() => startEdit(food)}
//                         className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-500"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDeleteFood(food.id)}
//                         className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-500"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

// export default FoodManagement
import React, { useState, useEffect } from 'react'

function FoodManagement({ token }) {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingFood, setEditingFood] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    price: ''
  })

  useEffect(() => {
    fetchFoods()
  }, [])

  const fetchFoods = async () => {
    try {
      const response = await fetch('http://localhost:7000/api/food/getall', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setFoods(data)
      } else {
        setError('Failed to fetch foods')
      }
    } catch (err) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  const handleAddFood = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:7000/api/food/reg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setFormData({ name: '', price: '' })
        fetchFoods()
        setError('')
      } else {
        setError('Failed to add food')
      }
    } catch (err) {
      setError('Network error')
    }
  }

  const handleUpdateFood = async (e) => {
    e.preventDefault()
    try {
      // CHANGED: editingFood.id to editingFood.foodId
      const response = await fetch(`http://localhost:7000/api/food/update/${editingFood.foodId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setEditingFood(null)
        setFormData({ name: '', price: '' })
        fetchFoods()
        setError('')
      } else {
        setError('Failed to update food')
      }
    } catch (err) {
      setError('Network error')
    }
  }

  const handleDeleteFood = async (foodId) => {
    if (window.confirm('Are you sure you want to delete this food item?')) {
      try {
        // CHANGED: parameter name from id to foodId for clarity
        const response = await fetch(`http://localhost:7000/api/food/delete/${foodId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })

        if (response.ok) {
          fetchFoods()
          setError('')
        } else {
          setError('Failed to delete food')
        }
      } catch (err) {
        setError('Network error')
      }
    }
  }

  const startEdit = (food) => {
    setEditingFood(food)
    setFormData({
      name: food.name,
      price: food.price
    })
  }

  const cancelEdit = () => {
    setEditingFood(null)
    setFormData({ name: '', price: '' })
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-6 text-gray-800">Food Management</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 mb-4 rounded">
          {error}
        </div>
      )}
      
      {/* Add/Edit Form */}
      <div className="bg-white border border-gray-300 rounded p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          {editingFood ? 'Edit Food Item' : 'Add New Food Item'}
        </h3>
        
        <form onSubmit={editingFood ? handleUpdateFood : handleAddFood}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Price</label>
            <input
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
              required
            />
          </div>
          
          <div className="flex space-x-2">
            <button
              type="submit"
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              {editingFood ? 'Update' : 'Add'} Food
            </button>
            
            {editingFood && (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      
      {/* Food List */}
      <div className="bg-white border border-gray-300 rounded overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-300">
            <tr>
              <th className="px-4 py-3 text-left text-gray-700">ID</th>
              <th className="px-4 py-3 text-left text-gray-700">Name</th>
              <th className="px-4 py-3 text-left text-gray-700">Price</th>
              <th className="px-4 py-3 text-left text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {foods.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-gray-500">
                  No food items found
                </td>
              </tr>
            ) : (
              foods.map((food) => (
                // CHANGED: key from food.id to food.foodId
                <tr key={food.foodId} className="border-b border-gray-200 hover:bg-gray-50">
                  {/* CHANGED: food.id to food.foodId */}
                  <td className="px-4 py-3 text-gray-700">{food.foodId}</td>
                  <td className="px-4 py-3 text-gray-700">{food.name}</td>
                  <td className="px-4 py-3 text-gray-700">${parseFloat(food.price).toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => startEdit(food)}
                        className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-500"
                      >
                        Edit
                      </button>
                      <button
                        // CHANGED: food.id to food.foodId
                        onClick={() => handleDeleteFood(food.foodId)}
                        className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-500"
                      >
                        Delete
                      </button>
                    </div>
                   </td>
                 </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default FoodManagement