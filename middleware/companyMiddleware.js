exports.attachCompany = (req, res, next) => {
    console.log(req.user)
    if (!req.user || !req.user.companyId) {
        return res.status(403).json({ message: "Company access denied" });
    }

    req.companyId = req.user.companyId;  // now controllers can filter data safely

    next();
};
