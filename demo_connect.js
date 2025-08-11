  const express = require('express')
    const mongoose = require('mongoose')
    const bodyparser = require('body-parser')
    
    const app = express()
    app.use(bodyparser.json())
    
  mongoose.connect("mongodb+srv://dudvil1:password@cluster0.guxmm.mongodb.net/shopping_list?retryWrites=true&w=majority",{
      useNewUrlParser: true,
      useUnifiedTopology: true
  })
  {
          useNewUrlParser: true
          useUnifiedTopology: true
      .then(() => console.log('mongo connected'))
       .catch(err => console.log(err));   
  }
    const port = process.env.PORT || 5000   
    
    app.listen(port, () => console.log(`server started in port ${port}`))