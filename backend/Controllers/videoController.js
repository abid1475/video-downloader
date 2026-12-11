const getVideoInfo = async (req, res) => {
  try {
    const { url } = req.body;

    // Check URL
    if (!url) {
      return res.status(400).json({
        success: false,
        message: "Please provide a video URL",
      });
    }

    // Validate YouTube URL
    let videoId;

    try {
      const parsedUrl = new URL(url);

      if (
        parsedUrl.hostname === "www.youtube.com" ||
        parsedUrl.hostname === "youtube.com" ||
        parsedUrl.hostname === "m.youtube.com"
      ) {
        videoId = parsedUrl.searchParams.get("v");
      } else if (parsedUrl.hostname === "youtu.be") {
        videoId = parsedUrl.pathname.slice(1);
      } else if (parsedUrl.hostname === "www.youtube-nocookie.com") {
        videoId = parsedUrl.pathname.split("/").filter(Boolean).pop();
      }
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid URL",
      });
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid YouTube video URL",
      });
    }

    // Return extracted video ID
    return res.status(200).json({
      success: true,
      message: "Video URL validated successfully",
      video: {
        videoId,
        title: null,
        thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        duration: null,
      },
    });
  } catch (error) {
    console.error("Video Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while processing video URL",
    });
  }
};

export { getVideoInfo };

import axios from "axios";

const downloadVideo = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "Video URL is required",
      });
    }

    const parsedUrl = new URL(url);

    if (!["https:", "http:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        success: false,
        message: "Invalid video URL",
      });
    }

    // Only allow approved video hosts.
    const allowedHosts = ["your-authorized-video-host.com"];

    if (!allowedHosts.includes(parsedUrl.hostname)) {
      return res.status(403).json({
        success: false,
        message: "This video source is not authorized",
      });
    }

    const response = await axios.get(url, {
      responseType: "stream",
      timeout: 30000,
      maxRedirects: 0,
      validateStatus: (status) => status === 200,
    });

    const contentType = response.headers["content-type"] || "";

    if (!contentType.startsWith("video/")) {
      response.data.destroy();

      return res.status(400).json({
        success: false,
        message: "The URL does not point to a video file",
      });
    }

    res.setHeader("Content-Type", contentType);

    res.setHeader("Content-Disposition", 'attachment; filename="video.mp4"');

    response.data.pipe(res);

    response.data.on("error", () => {
      if (!res.headersSent) {
        res.status(500).end();
      } else {
        res.destroy();
      }
    });
  } catch (error) {
    console.error("Download Error:", error.message);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Unable to download video",
      });
    }
  }
};

export { downloadVideo };
