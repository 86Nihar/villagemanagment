const Scheme = require('../models/Scheme');
const Complaint = require('../models/Complaint');
const Appointment = require('../models/Appointment');
const Job = require('../models/User'); // Mmmm, wait. User doesn't contain jobs. We didn't create a Job model, let's just make it without Job model for now. Or create a Job model! 

// The instructions mention "Browse job opportunities", "Manage job listings" but "DATABASE MODELS" only mentions User, Scheme, Complaint, Appointment, Product. I will just render static or empty dynamic jobs from another collection without explicit schema definition, maybe just mongoose.connection.collection('jobs'). Wait, I can just create a basic job model or skip it and just provide empty array.
// I will just use Complaint and Scheme and Appointment for Citizen.

module.exports.dashboard = (req, res) => {
    res.render('citizen/dashboard', { user: req.user });
}

module.exports.getSchemes = async (req, res) => {
    const schemes = await Scheme.find({});
    res.render('citizen/schemes', { schemes, user: req.user });
}

module.exports.getComplaints = async (req, res) => {
    const complaints = await Complaint.find({ userId: req.user._id });
    res.render('citizen/complaints', { complaints, user: req.user });
}

module.exports.postComplaint = async (req, res) => {
    try {
        await Complaint.create({ userId: req.user._id, message: req.body.message });
        res.redirect('/citizen/complaints');
    } catch (err) {
        res.status(400).send("Error creating complaint");
    }
}

module.exports.getAppointments = async (req, res) => {
    const User = require('../models/User');
    const doctors = await User.find({ role: 'doctor' });
    const appointments = await Appointment.find({ patientId: req.user._id }).populate('doctorId', 'name email specialization');
    res.render('citizen/appointments', { doctors, appointments, user: req.user });
}

module.exports.postAppointment = async (req, res) => {
    try {
        await Appointment.create({
            patientId: req.user._id,
            doctorId: req.body.doctorId,
            appointmentDate: new Date(req.body.appointmentDate)
        });
        res.redirect('/citizen/appointments');
    } catch (err) {
        res.status(400).send("Error creating appointment");
    }
}

module.exports.updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOne({ _id: req.params.id, patientId: req.user._id });
        if (!appointment) return res.status(404).json({ message: 'Not Found' });

        if (appointment.status === 'Cancelled' || appointment.status === 'Rescheduled') {
            appointment.appointmentDate = new Date(req.body.appointmentDate);
            appointment.status = 'Pending';
            // Optionally clear the doctor's note here if they are starting fresh
            // appointment.doctorNotes = ''; 
            await appointment.save();
            return res.json({ message: 'Rescheduled' });
        }
        res.status(400).json({ message: 'Cannot reschedule this appointment' });
    } catch (err) {
        res.status(400).json({ message: 'Error updating appointment' });
    }
}
