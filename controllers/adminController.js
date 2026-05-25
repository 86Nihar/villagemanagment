const User = require('../models/User');
const Scheme = require('../models/Scheme');
const Complaint = require('../models/Complaint');

module.exports.dashboard = async (req, res) => {
    const userCount = await User.countDocuments();
    const schemeCount = await Scheme.countDocuments();
    const complaintCount = await Complaint.countDocuments();
    res.render('admin/adminDashboard', { user: req.user, userCount, schemeCount, complaintCount });
}

module.exports.getSchemes = async (req, res) => {
    const schemes = await Scheme.find({});
    res.render('admin/schemes', { schemes, user: req.user });
}

module.exports.postScheme = async (req, res) => {
    await Scheme.create(req.body);
    res.redirect('/admin/schemes');
}

module.exports.deleteScheme = async (req, res) => {
    await Scheme.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
}

module.exports.getComplaints = async (req, res) => {
    const complaints = await Complaint.find({}).populate('userId', 'name email');
    res.render('admin/complaints', { complaints, user: req.user });
}

module.exports.updateComplaint = async (req, res) => {
    await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status });
    res.json({ message: 'Updated' });
}

module.exports.getUsers = async (req, res) => {
    const users = await User.find({});
    res.render('admin/users', { users, user: req.user });
}
