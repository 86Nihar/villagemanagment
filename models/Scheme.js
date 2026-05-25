const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    eligibility: {
        type: String,
        required: true
    },
    benefits: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    applicationMode: {
        type: String,
        enum: ['Online', 'Offline'],
        default: 'Offline'
    },
    onlineLink: {
        type: String,
        default: ''
    },
    offlineSteps: {
        type: String,
        default: 'Please visit your nearest Gram Panchayat for more details and application forms.'
    },
    imageUrl: {
        type: String,
        default: 'https://images.unsplash.com/photo-1532371911470-3d75a6c17e33?q=80&w=600&auto=format&fit=crop'
    }
}, { timestamps: true });

const Scheme = mongoose.model('Scheme', schemeSchema);
module.exports = Scheme;
