const express = require('express');
const app =new express();
const morgan=require('morgan');
app.use(morgan('dev'));

const travelRoutes=require('./routes/travelRoutes.js');

app.use('/api',travelRoutes); 

app.listen(3004,()=>{
    console.log('Server is running on port 3004');
});
