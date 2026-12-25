import PropTypes from "prop-types";
import { FaMapMarkerAlt, FaUser, FaCalendarAlt, FaClock } from "react-icons/fa";

import { EventCard, EventTitle, EventInfo, EventIcon } from "./Event.styled";

const Event = ({
  name,
  start,
  end,
  location,
  speaker,
  locationIcon: LocationIcon,
  speakerIcon: SpeakerIcon,
  dateIcon: DateIcon,
  timeIcon: TimeIcon,
}) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB");
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <EventCard>
      <EventTitle>{name}</EventTitle>

      <EventInfo>
        <EventIcon as={LocationIcon || FaMapMarkerAlt} />
        {location}
      </EventInfo>

      <EventInfo>
        <EventIcon as={SpeakerIcon || FaUser} />
        {speaker}
      </EventInfo>

      <EventInfo>
        <EventIcon as={DateIcon || FaCalendarAlt} />
        {formatDate(start)}
      </EventInfo>

      <EventInfo>
        <EventIcon as={TimeIcon || FaClock} />
        {formatTime(start)} - {formatTime(end)}
      </EventInfo>
    </EventCard>
  );
};

Event.propTypes = {
  name: PropTypes.string.isRequired,
  start: PropTypes.string.isRequired,
  end: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  speaker: PropTypes.string.isRequired,
  locationIcon: PropTypes.elementType,
  speakerIcon: PropTypes.elementType,
  dateIcon: PropTypes.elementType,
  timeIcon: PropTypes.elementType,
};

export default Event;
