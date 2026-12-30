import photo01 from '../assets/community/photo-01.jpeg';
import photo02 from '../assets/community/photo-02.jpeg';
import photo03 from '../assets/community/photo-03.jpeg';
import photo04 from '../assets/community/photo-04.jpeg';
import photo05 from '../assets/community/photo-05.jpeg';
import photo06 from '../assets/community/photo-06.jpeg';
import photo07 from '../assets/community/photo-07.jpeg';
import photo08 from '../assets/community/photo-08.jpeg';
import photo09 from '../assets/community/photo-09.jpeg';
import photo10 from '../assets/community/photo-10.jpeg';
import photo11 from '../assets/community/photo-11.jpeg';
import photo12 from '../assets/community/photo-12.jpeg';
import photo13 from '../assets/community/photo-13.jpeg';

const captions = [
  'Community members gathered at the CAST AI booth',
  'Attendees posing together at a conference',
  'Cloud Community Days group on stage',
  'A presenter leading a classroom session',
  'A live demo projected on stage',
  'A community group taking a selfie',
  'A full conference hall during a session',
  'Attendees gathered around tables in a meetup space',
  'A speaker on a blue-lit stage',
  'A packed classroom at a meetup',
  'Attendees posing together in a classroom',
  'A presenter on stage looking down at a device',
  'A group photo across the front of the room',
];

export const gallery = [photo01, photo02, photo03, photo04, photo05, photo06, photo07, photo08, photo09, photo10, photo11, photo12, photo13].map((image, index) => ({
  image,
  alt: captions[index],
}));
