import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { ArrowLeft, Play, Award } from 'lucide-react';
import { toast } from 'sonner';

const VIDEOS = [
  {
    id: '1',
    title: 'Morning Yoga for Joint Pain Relief',
    duration: '8:45',
    thumbnail: '🧘',
    category: 'Yoga',
    points: 5,
  },
  {
    id: '2',
    title: 'Ayurvedic Diet Tips for Kidney Health',
    duration: '5:20',
    thumbnail: '🥗',
    category: 'Diet',
    points: 5,
  },
  {
    id: '3',
    title: 'Doctor explains: Managing Diabetes Naturally',
    duration: '12:30',
    thumbnail: '👨‍⚕️',
    category: 'Doctor Advice',
    points: 10,
  },
  {
    id: '4',
    title: 'Breathing Exercises for Stress Relief',
    duration: '6:15',
    thumbnail: '🌬️',
    category: 'Lifestyle',
    points: 5,
  },
  {
    id: '5',
    title: 'Herbal Remedies for Better Sleep',
    duration: '7:30',
    thumbnail: '🌿',
    category: 'Remedies',
    points: 5,
  },
  {
    id: '6',
    title: 'Yoga Poses for Liver Detoxification',
    duration: '10:00',
    thumbnail: '🧘‍♀️',
    category: 'Yoga',
    points: 5,
  },
];

export const VideosScreen: React.FC = () => {
  const navigate = useNavigate();
  const { userData, earnPoints } = useApp();
  const [watchedVideos, setWatchedVideos] = useState<string[]>([]);

  const handleWatchVideo = (video: typeof VIDEOS[0]) => {
    if (!watchedVideos.includes(video.id)) {
      earnPoints(video.points);
      setWatchedVideos([...watchedVideos, video.id]);
      toast.success(`🎉 +${video.points} points earned for watching!`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="max-w-md mx-auto flex items-center space-x-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl text-gray-900">Videos & Reels</h1>
            <p className="text-gray-600">Learn and earn points</p>
          </div>
          <div className="text-right">
            <Award className="w-8 h-8 text-yellow-500 mx-auto" />
            <p className="text-sm text-gray-600">{userData.points} pts</p>
          </div>
        </div>
      </div>

      {/* Videos Feed */}
      <div className="max-w-md mx-auto p-6 space-y-4">
        <div className="bg-red-100 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-900">
            💡 Watch videos to earn points. All content is personalized for {userData.disease}
          </p>
        </div>

        {VIDEOS.map((video) => (
          <div key={video.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="relative">
              <div className="bg-gradient-to-br from-red-100 to-pink-100 h-48 flex items-center justify-center">
                <span className="text-6xl">{video.thumbnail}</span>
              </div>
              <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </div>
              {watchedVideos.includes(video.id) && (
                <div className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
                  <span>✓</span>
                  <span>Watched</span>
                </div>
              )}
            </div>

            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-gray-900">{video.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{video.category}</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600">
                  {watchedVideos.includes(video.id) ? 'Points earned' : `Earn +${video.points} points`}
                </span>
                <button
                  onClick={() => handleWatchVideo(video)}
                  className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  <Play className="w-4 h-4" />
                  <span>{watchedVideos.includes(video.id) ? 'Watch Again' : 'Watch'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
