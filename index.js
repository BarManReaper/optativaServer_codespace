console.log("Va bien")
const {PORT} = process.env

const app = require('./app')

app.listen(PORT,() =>   {
    console.log('server is running at port ${PORT}');
}
)