
function validateItem(req, res, next) {
    const {
        name,
        category,
        description,
        location,
        date,
        listingType
    } = req.body;
    if (
        !name ||
        !category ||
        !description ||
        !location ||
        !date ||
        !listingType
    ) {
        return res.status(400).json({
            message: "Please fill all required fields"
        });
    }
    if (!["Lost", "Found"].includes(listingType)) {
        return res.status(400).json({
            message: "Listing type must be Lost or Found"
        });
    }
    next();
}
module.exports = validateItem;
