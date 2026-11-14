const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Certification = require('../models/Certification');
const Contact = require('../models/Contact');

// ─── Projects ─────────────────────────────────────────────────────────────────
exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ order: 1 });
        res.json({ success: true, data: projects });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ─── Skills ───────────────────────────────────────────────────────────────────
exports.getSkills = async (req, res) => {
    try {
        const skills = await Skill.find().sort({ category: 1, order: 1 });
        // Group by category
        const grouped = skills.reduce((acc, skill) => {
            if (!acc[skill.category]) acc[skill.category] = [];
            acc[skill.category].push(skill);
            return acc;
        }, {});
        res.json({ success: true, data: grouped });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ─── Experiences ──────────────────────────────────────────────────────────────
exports.getExperiences = async (req, res) => {
    try {
        const experiences = await Experience.find().sort({ order: 1 });
        res.json({ success: true, data: experiences });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ─── Certifications ───────────────────────────────────────────────────────────
exports.getCertifications = async (req, res) => {
    try {
        const certs = await Certification.find().sort({ order: 1 });
        res.json({ success: true, data: certs });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ─── Contact ──────────────────────────────────────────────────────────────────
exports.submitContact = async (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }
    try {
        const contact = await Contact.create({ name, email, subject, message });
        res.status(201).json({ success: true, message: 'Message received! I\'ll get back to you soon.', data: contact });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json({ success: true, data: contacts });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
