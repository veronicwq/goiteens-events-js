import PropTypes from "prop-types";
import { FaMapMarkerAlt, FaUser, FaCalendarAlt, FaClock } from "react-icons/fa";

import Event from "../Event/Event";
import { Board, BoardTitle } from "./PageBoard.styled";

const PageBoard = ({ events }) => {
  return (
    <Board>
      <BoardTitle>Upcoming Events</BoardTitle>

      <ul>
        {events.map((event, index) => (
          <Event
            key={`${event.name}-${index}`}
            name={event.name}
            start={event.time.start}
            end={event.time.end}
            location={event.location}
            speaker={event.speaker}
            locationIcon={FaMapMarkerAlt}
            speakerIcon={FaUser}
            dateIcon={FaCalendarAlt}
            timeIcon={FaClock}
          />
        ))}
      </ul>
    </Board>
  );
};

PageBoard.propTypes = {
  events: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      speaker: PropTypes.string.isRequired,
      type: PropTypes.oneOf(["free", "paid", "vip"]).isRequired,
      time: PropTypes.shape({
        start: PropTypes.string.isRequired,
        end: PropTypes.string.isRequired,
      }).isRequired,
    }),
  ).isRequired,
};

export default PageBoard;
