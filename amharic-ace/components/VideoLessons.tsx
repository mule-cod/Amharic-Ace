import React, { useState } from 'react';
import { VIDEO_LESSONS_DATA } from '../constants';
import { VideoLesson } from '../types';
import Card from './common/Card';
import { useAuth } from '../hooks/useAuth';

// Utility to get YouTube video ID from various URL formats
const getYoutubeVideoId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};


const VideoLessons: React.FC = () => {
  const { currentUser, addCustomVideo, deleteCustomVideo } = useAuth();
  const userVideos = currentUser?.customData?.videos ?? [];
  const allVideos = [...userVideos, ...VIDEO_LESSONS_DATA];

  const [showForm, setShowForm] = useState(false);
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [newVideoDesc, setNewVideoDesc] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const videoId = getYoutubeVideoId(newVideoUrl);
    if (!videoId) {
      setError('Invalid YouTube URL. Please enter a valid link.');
      return;
    }
    if (!newVideoTitle.trim()) {
      setError('Please enter a title for the video.');
      return;
    }

    const newVideo: VideoLesson = {
      title: newVideoTitle,
      description: newVideoDesc,
      videoId: videoId,
    };
    
    addCustomVideo(newVideo);
    
    // Reset form
    setShowForm(false);
    setNewVideoUrl('');
    setNewVideoTitle('');
    setNewVideoDesc('');
  };

  const handleDeleteVideo = (videoIdToDelete: string) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      deleteCustomVideo(videoIdToDelete);
    }
  };


  return (
    <div>
      <Card className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Video Lessons</h2>
            <p className="text-gray-300">Watch curated videos to help you learn Amharic.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="w-full md:w-auto py-3 px-6 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105"
        >
          Add Video
        </button>
      </Card>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-20 p-4">
          <Card className="w-full max-w-lg border-green-400">
            <h3 className="text-2xl font-bold mb-4 text-green-400 neon-text">Add a New Video Lesson</h3>
            <form onSubmit={handleAddVideo}>
              <div className="mb-4">
                <label htmlFor="video-title" className="block text-gray-300 font-semibold mb-2">Title</label>
                <input
                  id="video-title"
                  type="text"
                  value={newVideoTitle}
                  onChange={(e) => setNewVideoTitle(e.target.value)}
                  className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                  placeholder="e.g., Amharic Conversation Practice"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="video-url" className="block text-gray-300 font-semibold mb-2">YouTube URL</label>
                <input
                  id="video-url"
                  type="text"
                  value={newVideoUrl}
                  onChange={(e) => setNewVideoUrl(e.target.value)}
                  className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </div>
              <div className="mb-4">
                <label htmlFor="video-desc" className="block text-gray-300 font-semibold mb-2">Description (Optional)</label>
                <textarea
                  id="video-desc"
                  value={newVideoDesc}
                  onChange={(e) => setNewVideoDesc(e.target.value)}
                  className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                  rows={3}
                  placeholder="A short description of the video."
                />
              </div>
              {error && <p className="text-red-500 mb-4">{error}</p>}
              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-lg hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 font-bold text-white bg-green-600 rounded-lg shadow-md shadow-green-500/40 hover:bg-green-500 transition-all"
                >
                  Add Video
                </button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {allVideos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allVideos.map(video => (
            <Card key={video.videoId} className="flex flex-col relative group">
                <div className="aspect-w-16 aspect-h-9 mb-4">
                <iframe
                    className="w-full h-full rounded-lg shadow-md border border-green-500/20"
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
                </div>
                <h3 className="text-xl font-bold text-green-400 neon-text">{video.title}</h3>
                <p className="text-gray-400 mt-2 flex-grow">{video.description}</p>
                 {userVideos.some(v => v.videoId === video.videoId) && (
                    <button
                        onClick={() => handleDeleteVideo(video.videoId)}
                        className="absolute top-2 right-2 bg-gray-900 bg-opacity-80 text-red-500 p-1.5 rounded-full hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        aria-label="Delete video"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    </button>
                 )}
            </Card>
            ))}
        </div>
      ) : (
        <Card className="text-center py-12">
            <h3 className="text-xl text-gray-300">No videos yet.</h3>
            <p className="text-gray-400 mt-2">Click the "Add Video" button to get started!</p>
        </Card>
      )}

    </div>
  );
};

export default VideoLessons;