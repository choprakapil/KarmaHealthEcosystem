import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { ArrowLeft, Award, BookOpen } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { toast } from 'sonner';

const ARTICLES = [
  {
    id: '1',
    title: 'Top 10 Ayurvedic Herbs for Joint Health',
    category: 'Beneficial Herbs',
    icon: '🌿',
    points: 5,
    content:
      'Ayurveda offers powerful herbs that reduce inflammation and support joint health. Turmeric, Ashwagandha, and Guggulu are highly effective...',
  },
  {
    id: '2',
    title: 'Morning Rituals to Boost Your Health',
    category: 'Treatment Blogs',
    icon: '☀️',
    points: 5,
    content:
      'Start your day with these Ayurvedic practices: drinking warm water, tongue scraping, oil pulling, and gentle stretching...',
  },
  {
    id: '3',
    title: 'Foods That Heal: Kidney-Friendly Diet',
    category: 'Food Remedies',
    icon: '🥗',
    points: 5,
    content:
      'Support your kidney function with these foods: cucumber, watermelon, leafy greens, and berries. Avoid excess salt and processed foods...',
  },
  {
    id: '4',
    title: 'Understanding Doshas: Your Body Type',
    category: 'Treatment Blogs',
    icon: '⚖️',
    points: 5,
    content:
      'Ayurveda recognizes three doshas: Vata, Pitta, and Kapha. Understanding your dosha helps personalize your health approach...',
  },
  {
    id: '5',
    title: 'Stress Relief with Ayurvedic Practices',
    category: 'Treatment Blogs',
    icon: '🧘',
    points: 5,
    content:
      'Combat stress naturally with meditation, pranayama, Abhyanga massage, and calming herbs like Brahmi and Jatamansi...',
  },
];

export const KnowledgeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { userData, earnPoints } = useApp();
  const [selectedArticle, setSelectedArticle] = useState<typeof ARTICLES[0] | null>(null);
  const [readArticles, setReadArticles] = useState<string[]>([]);

  const handleReadArticle = (article: typeof ARTICLES[0]) => {
    setSelectedArticle(article);
    if (!readArticles.includes(article.id)) {
      earnPoints(article.points);
      setReadArticles([...readArticles, article.id]);
      toast.success(`🎉 +${article.points} points earned for reading!`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="max-w-md mx-auto flex items-center space-x-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl text-gray-900">Knowledge Center</h1>
            <p className="text-gray-600">Learn & grow</p>
          </div>
          <div className="text-right">
            <Award className="w-8 h-8 text-yellow-500 mx-auto" />
            <p className="text-sm text-gray-600">{userData.points} pts</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto p-6 space-y-4">
        <div className="bg-purple-100 border border-purple-200 rounded-lg p-4">
          <p className="text-sm text-purple-900">
            📚 Read articles to earn points. All content is curated for {userData.disease}
          </p>
        </div>

        {ARTICLES.map((article) => (
          <button
            key={article.id}
            onClick={() => handleReadArticle(article)}
            className="w-full bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition text-left"
          >
            <div className="flex items-start space-x-4">
              <div className="bg-purple-100 p-3 rounded-lg text-2xl">{article.icon}</div>
              <div className="flex-1 space-y-2">
                <h3 className="text-gray-900">{article.title}</h3>
                <p className="text-sm text-gray-600">{article.category}</p>
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-green-600">
                    {readArticles.includes(article.id) ? '✓ Read' : `Earn +${article.points} points`}
                  </span>
                  <span className="text-xs text-purple-600 flex items-center space-x-1">
                    <BookOpen className="w-3 h-3" />
                    <span>3 min read</span>
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Article Dialog */}
      <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <span className="text-2xl">{selectedArticle?.icon}</span>
              <span>{selectedArticle?.title}</span>
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-600">
              {selectedArticle?.category}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-700">{selectedArticle?.content}</p>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                This is a preview. Full articles would contain detailed information, images, and actionable tips.
              </p>
            </div>
            <Button onClick={() => setSelectedArticle(null)} className="w-full">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};