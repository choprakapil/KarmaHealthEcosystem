import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, Recipe } from '../contexts/AppContext';
import { ArrowLeft, Heart, Clock, ChefHat, Award, Plus, Timer } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { toast } from 'sonner';

const AYURVEDIC_RECIPES: Recipe[] = [
  {
    id: 'golden-milk',
    title: 'Ayurvedic Golden Milk (Haldi Doodh)',
    description: 'Traditional turmeric milk for immunity and better sleep',
    prepTime: '2 mins',
    cookTime: '8 mins',
    difficulty: 'easy',
    servings: 1,
    emoji: '🍲',
    doctor: 'Dr. Rajesh Kumar',
    category: 'Beverage',
    ingredients: [
      '1 cup milk (dairy or plant-based)',
      '1/2 tsp turmeric powder',
      '1/4 tsp black pepper',
      '1/4 tsp cinnamon powder',
      '1 tsp honey (optional)',
      'A pinch of cardamom',
    ],
    instructions: [
      'Heat the milk in a small pot over medium heat',
      'Add turmeric, black pepper, cinnamon, and cardamom',
      'Stir continuously for 5-7 minutes until well combined',
      'Remove from heat and let it cool slightly',
      'Add honey if desired (when milk is warm, not hot)',
      'Pour into a cup and enjoy before bedtime',
    ],
    benefits: [
      'Boosts immunity and fights inflammation',
      'Promotes better sleep quality',
      'Aids in digestion',
      'Anti-aging and skin health properties',
      'Helps with joint pain and arthritis',
    ],
  },
  {
    id: 'kitchari',
    title: 'Kitchari - Complete Detox Meal',
    description: 'Balancing rice and lentil dish for digestive health',
    prepTime: '10 mins',
    cookTime: '30 mins',
    difficulty: 'medium',
    servings: 4,
    emoji: '🥘',
    doctor: 'Dr. Priya Sharma',
    category: 'Main Dish',
    ingredients: [
      '1/2 cup basmati rice',
      '1/2 cup yellow moong dal',
      '2 tbsp ghee',
      '1 tsp cumin seeds',
      '1/2 tsp turmeric powder',
      '1 tsp grated ginger',
      '4 cups water',
      'Salt to taste',
      'Fresh cilantro for garnish',
    ],
    instructions: [
      'Rinse rice and dal together until water runs clear',
      'Heat ghee in a pot and add cumin seeds',
      'When seeds splutter, add ginger and turmeric',
      'Add rice and dal, stir for 1-2 minutes',
      'Add water and salt, bring to boil',
      'Reduce heat, cover and simmer for 25-30 minutes',
      'Stir occasionally until creamy consistency',
      'Garnish with cilantro and serve hot',
    ],
    benefits: [
      'Easy to digest and nourishing',
      'Balances all three doshas',
      'Detoxifies the body gently',
      'Provides complete protein',
      'Calms the nervous system',
    ],
  },
  {
    id: 'triphala-tea',
    title: 'Triphala Tea - Digestive Tonic',
    description: 'Three-fruit herbal tea for gut cleansing',
    prepTime: '2 mins',
    cookTime: '5 mins',
    difficulty: 'easy',
    servings: 1,
    emoji: '🍵',
    doctor: 'Dr. Amit Verma',
    category: 'Beverage',
    ingredients: [
      '1/2 tsp triphala powder',
      '1 cup hot water',
      '1 tsp honey (optional)',
      'A few drops of lemon juice',
    ],
    instructions: [
      'Boil water and let it cool slightly',
      'Add triphala powder to the hot water',
      'Stir well and let it steep for 5 minutes',
      'Strain if desired',
      'Add honey and lemon juice',
      'Drink on empty stomach in the morning',
    ],
    benefits: [
      'Gentle detoxification',
      'Improves digestion and elimination',
      'Rich in antioxidants',
      'Supports healthy metabolism',
      'Promotes regular bowel movements',
    ],
  },
  {
    id: 'ashwagandha-laddoo',
    title: 'Ashwagandha Energy Balls',
    description: 'Stress-relieving sweet treats for vitality',
    prepTime: '15 mins',
    cookTime: '0 mins',
    difficulty: 'easy',
    servings: 10,
    emoji: '🍪',
    doctor: 'Dr. Meena Patel',
    category: 'Snack',
    ingredients: [
      '1 cup dates (pitted)',
      '1/2 cup almonds',
      '1/4 cup cashews',
      '2 tbsp ashwagandha powder',
      '1 tbsp ghee',
      '1/2 tsp cardamom powder',
      'Desiccated coconut for coating',
    ],
    instructions: [
      'Blend dates, almonds, and cashews into a paste',
      'Add ashwagandha powder, ghee, and cardamom',
      'Mix thoroughly until well combined',
      'Take small portions and roll into balls',
      'Roll each ball in desiccated coconut',
      'Store in refrigerator for up to 2 weeks',
    ],
    benefits: [
      'Reduces stress and anxiety',
      'Boosts energy and stamina',
      'Supports immune function',
      'Enhances brain function',
      'Healthy sweet snack option',
    ],
  },
  {
    id: 'tulsi-ginger-tea',
    title: 'Tulsi Ginger Immunity Tea',
    description: 'Holy basil and ginger blend for respiratory health',
    prepTime: '3 mins',
    cookTime: '10 mins',
    difficulty: 'easy',
    servings: 2,
    emoji: '☕',
    doctor: 'Dr. Suresh Reddy',
    category: 'Beverage',
    ingredients: [
      '10-12 fresh tulsi leaves',
      '1 inch ginger (sliced)',
      '2 cups water',
      '1/2 tsp black pepper',
      '1 tsp honey',
      '1 small cinnamon stick',
    ],
    instructions: [
      'Boil water in a pot',
      'Add tulsi leaves, ginger, and cinnamon',
      'Simmer for 8-10 minutes',
      'Add black pepper and stir',
      'Strain into cups',
      'Add honey when slightly cooled',
      'Drink warm twice daily',
    ],
    benefits: [
      'Powerful immunity booster',
      'Relieves cold and cough',
      'Anti-inflammatory properties',
      'Reduces stress naturally',
      'Supports respiratory health',
    ],
  },
  {
    id: 'amla-chutney',
    title: 'Fresh Amla Chutney',
    description: 'Vitamin C rich condiment for digestion',
    prepTime: '10 mins',
    cookTime: '0 mins',
    difficulty: 'easy',
    servings: 6,
    emoji: '🥫',
    doctor: 'Dr. Kavita Singh',
    category: 'Condiment',
    ingredients: [
      '5-6 fresh amla (Indian gooseberry)',
      '1 cup fresh coriander leaves',
      '2 green chilies',
      '1 tsp cumin seeds (roasted)',
      'Salt to taste',
      '1 tsp jaggery',
      '2 tbsp water',
    ],
    instructions: [
      'Remove seeds from amla and chop roughly',
      'Blend amla, coriander, and green chilies',
      'Add roasted cumin, salt, and jaggery',
      'Add water and blend to smooth paste',
      'Adjust seasoning as needed',
      'Store in airtight container in fridge',
      'Consume within 3-4 days',
    ],
    benefits: [
      'Highest natural source of Vitamin C',
      'Aids in digestion',
      'Improves skin and hair health',
      'Boosts metabolism',
      'Supports liver function',
    ],
  },
];

export const RecipesScreen: React.FC = () => {
  const navigate = useNavigate();
  const { userData, toggleFavoriteRecipe, addRecipeToRoutine, earnPoints } = useApp();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showAddToRoutine, setShowAddToRoutine] = useState(false);
  const [selectedTime, setSelectedTime] = useState('08:00');
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');

  const filteredRecipes =
    filter === 'favorites'
      ? AYURVEDIC_RECIPES.filter((r) => userData.favoriteRecipes.includes(r.id))
      : AYURVEDIC_RECIPES;

  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    // Earn 5 points for reading a recipe
    earnPoints(5);
    toast.success('You earned 5 points for reading this recipe! 🎉');
  };

  const handleAddToRoutine = () => {
    if (selectedRecipe) {
      addRecipeToRoutine(selectedRecipe, selectedTime);
      toast.success(`${selectedRecipe.title} added to your routine at ${selectedTime}!`);
      setShowAddToRoutine(false);
      setSelectedRecipe(null);
    }
  };

  const handleToggleFavorite = (recipeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavoriteRecipe(recipeId);
    const isFavorited = !userData.favoriteRecipes.includes(recipeId);
    toast.success(isFavorited ? 'Added to favorites! ❤️' : 'Removed from favorites');
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="max-w-md mx-auto flex items-center space-x-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl text-gray-900">Ayurvedic Homely Recipes</h1>
            <p className="text-gray-600">Traditional healing through food</p>
          </div>
          <div className="text-right">
            <Award className="w-8 h-8 text-yellow-500 mx-auto" />
            <p className="text-sm text-gray-600">{userData.points} pts</p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Filter Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 px-4 rounded-lg transition ${
              filter === 'all'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            All Recipes ({AYURVEDIC_RECIPES.length})
          </button>
          <button
            onClick={() => setFilter('favorites')}
            className={`flex-1 py-2 px-4 rounded-lg transition flex items-center justify-center gap-2 ${
              filter === 'favorites'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Heart className="w-4 h-4" />
            Favorites ({userData.favoriteRecipes.length})
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-orange-100 to-amber-100 border border-orange-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <ChefHat className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-gray-900 mb-1">Earn Points While Learning!</h3>
              <p className="text-sm text-gray-700">
                Read recipes to earn 5 points each. Add them to your routine and complete them for more points!
              </p>
            </div>
          </div>
        </div>

        {/* Recipes List */}
        {filteredRecipes.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-900 mb-2">No Favorite Recipes Yet</h3>
            <p className="text-gray-600">Start adding recipes to your favorites!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRecipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => handleRecipeClick(recipe)}
                className="bg-white rounded-xl p-4 hover:shadow-lg transition cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="text-4xl">{recipe.emoji}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-gray-900">{recipe.title}</h3>
                      <button
                        onClick={(e) => handleToggleFavorite(recipe.id, e)}
                        className="flex-shrink-0 p-1 hover:bg-gray-100 rounded-full transition"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            userData.favoriteRecipes.includes(recipe.id)
                              ? 'fill-red-500 text-red-500'
                              : 'text-gray-400'
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{recipe.description}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="bg-gray-100 px-2 py-1 rounded-full">
                        <p className="text-xs text-gray-700">👨‍⚕️ {recipe.doctor}</p>
                      </div>
                      <div className="bg-green-100 px-2 py-1 rounded-full">
                        <p className="text-xs text-green-700">⏱️ {recipe.prepTime}</p>
                      </div>
                      <div className={`px-2 py-1 rounded-full ${getDifficultyColor(recipe.difficulty)}`}>
                        <p className="text-xs capitalize">{recipe.difficulty}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recipe Detail Dialog */}
      <Dialog open={!!selectedRecipe && !showAddToRoutine} onOpenChange={() => setSelectedRecipe(null)}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          {selectedRecipe && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <span className="text-3xl">{selectedRecipe.emoji}</span>
                  <span>{selectedRecipe.title}</span>
                </DialogTitle>
                <DialogDescription>{selectedRecipe.description}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {/* Recipe Info */}
                <div className="flex gap-2">
                  <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                    <Clock className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-700">{selectedRecipe.prepTime}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                    <Timer className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-700">{selectedRecipe.cookTime}</span>
                  </div>
                  <div className={`px-3 py-1 rounded-lg ${getDifficultyColor(selectedRecipe.difficulty)}`}>
                    <span className="text-sm capitalize">{selectedRecipe.difficulty}</span>
                  </div>
                </div>

                {/* Ingredients */}
                <div>
                  <h3 className="text-gray-900 mb-2">Ingredients (Serves {selectedRecipe.servings})</h3>
                  <ul className="space-y-1">
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-green-500 mt-1">•</span>
                        <span>{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="text-gray-900 mb-2">Instructions</h3>
                  <ol className="space-y-2">
                    {selectedRecipe.instructions.map((instruction, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs">
                          {index + 1}
                        </span>
                        <span className="flex-1">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Benefits */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="text-gray-900 mb-2">Health Benefits</h3>
                  <ul className="space-y-1">
                    {selectedRecipe.benefits.map((benefit, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-green-600 mt-1">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <DialogFooter className="flex gap-2">
                <Button
                  onClick={() => {
                    setShowAddToRoutine(true);
                  }}
                  className="flex-1 bg-green-500 hover:bg-green-600"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add to Routine
                </Button>
                <Button
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    if (selectedRecipe) {
                      handleToggleFavorite(selectedRecipe.id, e);
                    }
                  }}
                  variant="outline"
                  className={
                    selectedRecipe && userData.favoriteRecipes.includes(selectedRecipe.id)
                      ? 'border-red-500 text-red-500'
                      : ''
                  }
                >
                  <Heart
                    className={`w-4 h-4 ${
                      selectedRecipe && userData.favoriteRecipes.includes(selectedRecipe.id)
                        ? 'fill-red-500'
                        : ''
                    }`}
                  />
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add to Routine Dialog */}
      <Dialog open={showAddToRoutine} onOpenChange={() => setShowAddToRoutine(false)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add to Daily Routine</DialogTitle>
            <DialogDescription>
              Choose a time to prepare {selectedRecipe?.title}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-700 mb-2 block">Select Time</label>
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm text-gray-700">
                💡 This recipe will be added to your daily routine. Complete it to earn 10 points!
              </p>
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button onClick={() => setShowAddToRoutine(false)} variant="outline" className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleAddToRoutine} className="flex-1 bg-green-500 hover:bg-green-600">
              Add to Routine
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
