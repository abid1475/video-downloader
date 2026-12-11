import { useState } from "react";
import axios from "axios";

const Home = () => {
  const [videoUrl, setVideoUrl] = useState("");
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setVideo(null);

    if (!videoUrl.trim()) {
      return setError("Please enter a YouTube video URL");
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        "http://localhost:3000/api/v1/video/info",
        { url: videoUrl },
      );

      if (data.success) {
        setVideo(data.video);
      } else {
        setError(data.message || "Unable to fetch video information");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl font-bold">
            VD
          </div>

          <h1 className="text-4xl font-bold md:text-5xl">Video Downloader</h1>

          <p className="mt-4 text-slate-400">
            Enter a video URL to check available video information.
          </p>
        </div>

        {/* URL Form */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl md:p-8">
          <form onSubmit={handleSubmit}>
            <label className="mb-3 block text-sm font-medium text-slate-300">
              Video URL
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="Paste your YouTube video URL here..."
                className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Processing..." : "Get Video"}
              </button>
            </div>
          </form>

          {/* Error */}
          {error && (
            <div className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="mt-6 text-center text-blue-400">
              Processing video information...
            </div>
          )}

          {/* Video Preview */}

          {/* Video Preview */}
          {video && (
            <div className="mt-8 border-t border-slate-800 pt-6">
              <h2 className="mb-5 text-xl font-semibold">Video Information</h2>

              <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800">
                {video.thumbnail && (
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="h-56 w-full object-cover"
                  />
                )}

                <div className="p-5">
                  <h3 className="text-lg font-semibold">{video.title}</h3>

                  {video.duration && (
                    <p className="mt-2 text-sm text-slate-400">
                      Duration: {video.duration}
                    </p>
                  )}

                  {/* Download Button */}
                  <button
                    onClick={() => {
                      if (!video.downloadUrl) {
                        setError("No authorized download source is available.");
                        return;
                      }

                      window.open(
                        video.downloadUrl,
                        "_blank",
                        "noopener,noreferrer",
                      );
                    }}
                    disabled={!video.downloadUrl}
                    className="mt-6 w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Download Video
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Information */}
        <p className="mt-7 text-center text-sm text-slate-500">
          Only use downloading features for content you own or have permission
          to download.
        </p>
      </div>
    </div>
  );
};

export default Home;
