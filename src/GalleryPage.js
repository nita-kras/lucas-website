import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopBar from './TopBar';
import { Grid, Box, Card, CardActionArea } from '@mui/material';
import './GalleryPage.css';

const folderNames = ['music_video_for_love_me_like_that_2026',
    'gunpowder_fantasies_2026','editorial_shoot_inside_warmth_2026','warmth_2026','set_for_the_tension_held_2025','a_thousand_deaths_2025','hidden_away_2025','grinderhead_','ilatd_tshirts_','laughing_2024','stare_2024','the_end_is_coming_2024','mother_and_child_2024', 'lets_fuck_2024', 'crash_landed_2024', 'chain_2024_', 'light_the_way_2024', 'warhammer_2024', 'the_mystery_of_the_blood-bath_bath_house_2024', 'iron_man_tshirts_', 'touch_is_love_2024','ring_', 'name_2023', 'refined_slag_2023', 'acceleration_2023', 'your_mood_swings_are_giving_me_whiplash_2023', 'ball_and_socket_2023', '100_2023', 'my_deepest_desires_2023', 'you_&_i_2023', 'ive_lived_2022', 'the_sentient_oil_spoke_2022', 'perfect_synthesis_2022', 'synthesis_2022', 'insert_me,_a_perfect_coupling_2022','fever_2022', 'throwup_from_my_feelings_inside_','sweet_',  'shredding_out_of_me_2021'];

// Loads graded.jpg if it exists, otherwise image1.jpg. Resolves with whichever
// path worked, so the page can wait until every thumbnail is ready.
const resolveThumbnail = (folder) =>
  new Promise((resolve) => {
    const base = `${process.env.PUBLIC_URL}/works/worksThumbnails/${folder}`;

    const tryLoad = (src, onFail) => {
      const img = new Image();
      img.onload = () => resolve(src);
      img.onerror = onFail;
      img.src = src;
    };

    tryLoad(`${base}/graded.jpg`, () =>
      tryLoad(`${base}/image1.jpg`, () => resolve(`${base}/image1.jpg`)) // if even this fails, don't hang the page
    );
  });

const GalleryPage = () => {
  const [works, setWorks] = useState([]);
  const [thumbnails, setThumbnails] = useState({}); // folder -> thumbnail path that loaded
  const [isLoading, setIsLoading] = useState(true);
  const [titleMapping, setTitleMapping] = useState({}); // State for title mappings
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch title mapping file
    const fetchTitleMapping = async () => {
      try {
        const response = await fetch(`${process.env.PUBLIC_URL}/workTitles.json`);
        const data = await response.json();
        setTitleMapping(data);
      } catch (error) {
        console.error("Error loading title mappings:", error);
      }
    };

    fetchTitleMapping();
  }, []);

  useEffect(() => {
    let cancelled = false;

    // Preload every thumbnail, then reveal the whole grid together
    Promise.all(folderNames.map(resolveThumbnail)).then((sources) => {
      if (cancelled) return;
      const map = {};
      folderNames.forEach((folder, i) => {
        map[folder] = sources[i];
      });
      setThumbnails(map);
      setIsLoading(false);
    });

    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const worksData = folderNames.map((folder, index) => ({
      id: index + 1,
      folder,
      thumbnail: thumbnails[folder],
      formattedFolderName: titleMapping[folder] || folder.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()),
    }));
    setWorks(worksData);
  }, [titleMapping, thumbnails]); // Ensure this useEffect runs after titleMapping and thumbnails are set

  const handleCardClick = (folder) => {
    navigate(`/folder/${folder}`);
  };

  return (
    <div className="homepage">
      <TopBar />
      {isLoading ? (
        <div className="gallery-loading-spinner" />
      ) : (
        <Box className="grid-container" sx={{ flexGrow: 1 }}>
          <Grid container columnSpacing={2} rowSpacing={5}>
            {works.map((work) => (
              <Grid item xs={12} sm={6} md={4} key={work.id}>
                <Card sx={{ boxShadow: 'none', borderRadius: 0 }}>
                  <CardActionArea onClick={() => handleCardClick(work.folder)}>
                    <div className="card-container">
                      <img
                        src={work.thumbnail}
                        alt={`Work ${work.id}`}
                        className="card-image"
                      />
                      <div className="card-overlay">
                        {work.formattedFolderName} {/* Display name on hover */}
                      </div>
                    </div>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </div>
  );
};

export default GalleryPage;