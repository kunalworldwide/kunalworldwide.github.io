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

export const gallery = [photo01, photo02, photo03, photo04, photo05, photo06, photo07, photo08, photo09, photo10, photo11, photo12, photo13].map((image, index) => ({
  image,
  alt: `Cloud-native community event photo ${index + 1}`,
}));
