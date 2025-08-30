 const validate = (schema) => (req, res, next) => {
  try {
    req.validated = schema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: err.errors?.map(e => ({ path: e.path.join('.'), message: e.message })) ?? []
    });
  }
};

export { validate };
