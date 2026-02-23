const app = require('./server');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 4000;

(async function bootstrap() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`ABITM Exam server running on port ${PORT}`);
  });
})();
