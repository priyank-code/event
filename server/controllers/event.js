import Sponsor from "../models/Sponsor.js";
import Event from "../models/Event.js";

export const create = async (req, res) => {
  try {
    const { title, description, date, bannerImage, sponsors } = req.body;
    const sponsorIds = [];
    if (sponsors && sponsors.length > 0) {
      for (const s of sponsors) {
        const savedSponsor = await Sponsor.findOneAndUpdate(
          { name: s.name },
          { website: s.website },
          { upsert: true, new: true },
        );
        if (savedSponsor) {
          sponsorIds.push(savedSponsor._id);
        }
      }
    }

    const newEvent = new Event({
      title,
      description,
      date,
      bannerImage,
      sponsors: sponsorIds,
      createBy: req.user._id,
    });

    const event = await newEvent.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const view = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json({ events });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const { title, description, date, bannerImage, sponsors } = req.body;
    const sponsorIds = [];
    if (sponsors && sponsors.length > 0) {
      for (const s of sponsors) {
        const savedSponsor = await Sponsor.findOneAndUpdate(
          { name: s.name },
          { website: s.website },
          { upsert: true, new: true },
        );
        if (savedSponsor) {
          sponsorIds.push(savedSponsor._id);
        }
      }
    }

    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.createdBy.toString() !== req.user.id) {
      return res
        .status(401)
        .json({ message: "not authorized tp update this event" });
    }

    const updateEvent = await Event.findByIdAndUpdate(req.params.id, {
      title,
      description,
      date,
      bannerImage,
      sponsors: sponsorIds,
      new: true,
    }).populate("sponsors");

    res.json(updateEvent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.createdBy.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not authorize to Delete",
      });
    }
    await event.deleteOne();
    res.json({ message: "Event deleted Successfull" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
