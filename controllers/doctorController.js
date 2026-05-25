const Appointment = require('../models/Appointment');

module.exports.dashboard = async (req, res) => {
    const appointments = await Appointment.find({ doctorId: req.user._id }).populate('patientId', 'name email');
    res.render('doctor/doctorDashboard', { appointments, user: req.user });
}

module.exports.updateAppointment = async (req, res) => {
    const updateData = {};
    if (req.body.status) updateData.status = req.body.status;
    if (typeof req.body.doctorNotes !== 'undefined') updateData.doctorNotes = req.body.doctorNotes;
    await Appointment.findByIdAndUpdate(req.params.id, updateData);
    res.json({ message: 'Updated' });
}
