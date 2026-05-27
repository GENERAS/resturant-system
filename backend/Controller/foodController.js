const db = require('../Config/connection');
exports.regFood =  async (req,res) => {
    try{
        const {name, price} = req.body;
        const [existing] = await db.execute('SELECT * FROM `food` WHERE name =?',
            [name]);
        if(existing.length>0){
            return res.status(403).json({message:'food already exists'});
        }
        const query = 'INSERT INTO `food`( `name`, `price`) VALUES (?,?)';
        await db.execute(query,[name,price]);
        res.status(201).json({message:'food registered successfully'});
    }
    catch(error){
        return res.status(500).json({error:error.message});

    }
};
/////select all 
exports.getAllFood = async (req,res) =>{
    try{
        const[rows]  = await db.execute ('SELECT * FROM `food`');
        if(rows.length === 0){
            return res.status(404).json({messaage: ' food not found'});

        }
        res.status(200).json(rows);
    }
catch(error){
    return res.status(500).json({error:error.message});

}
};
//////////////selectby id

exports.getFoodById = async (req,res) =>{
    try{
        const{id} = req.params;
        const[rows] = await db.execute('SELECT * FROM `food` WHERE foodId =?',
            [id]);
        if (rows.length === 0){
            return res.status(404).json({message:' food not found'});


        }
res.status(200).json(rows[0]);

    }
    catch(error){
        return res.status(500).json({error:error.message});
    }
};

///////////////// DELETE food

exports.deleteFood = async (req,res) =>{
    
    try{

        const {id} = req.params;
        const [rows] = await db.execute('DELETE FROM `food` WHERE foodId =?',[id]);
        if(rows.affectedRows === 0){
            res.status(404).json({message:'food not found'})
        }
res.status(200).json({ message:'food deleted successfully'});
    }
catch(error){
    return res.status(500).json({error:error.message});
}
 };
    


//////////////////update food
exports.updateFood = async(req,res) => {
    try{
        const {name,price} =req.body;
        const { id } = req.params;
        const query  = 'UPDATE `food` SET `name`=?,`price`=? WHERE foodId =?';
        const [rows] = await db.execute(query,[name,price,id]);
        if(rows.affectedRows === 0){
            return res.status(404).json({
                message:'food not found' 
            });
        }
        res.status(200).json({message:'food updated successfully'})

    }
    catch(error){
        return res.status(500).json({error:error.message});
    }
};
