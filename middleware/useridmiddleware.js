const RandomId = () => {
  const today = new Date();
  const pad = (num, size = 2) => String(num).padStart(size, "0");

  const year = String(today.getFullYear()).slice(-2);
  const month = pad(today.getMonth() + 1);
  const day = pad(today.getDate());
  const hour = pad(today.getHours());
  const minute = pad(today.getMinutes());
  const second = pad(today.getSeconds());
  const millisecond = pad(today.getMilliseconds(), 3);

  return `${year}${month}${day}${hour}${minute}${second}${millisecond}`;
};

module.exports = (req, res, next) => {
  req.generatedUserId = RandomId();  
  next();
};
