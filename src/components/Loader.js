import React from "react";
import { Box, Skeleton, Paper } from "@mui/material";

// skeleton placeholder shown while we wait for the api
function Loader({ rows = 4 }) {
  return (
    <Paper elevation={2} sx={{ p: 2 }}>
      {Array.from({ length: rows }).map((_, i) => (
        <Box key={i} sx={{ display: "flex", gap: 2, mb: 1 }}>
          <Skeleton variant="text" width="25%" height={32} />
          <Skeleton variant="text" width="25%" height={32} />
          <Skeleton variant="text" width="25%" height={32} />
          <Skeleton variant="text" width="25%" height={32} />
        </Box>
      ))}
    </Paper>
  );
}

export default Loader;
