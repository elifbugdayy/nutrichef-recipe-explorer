import { useEffect, useMemo, useState } from 'react'
import './App.css'

const ingredientsPlaceholder = 'e.g., chicken, tomato, garlic'

const LoadingBar = ({ label }) => (
  <div className="loading-wrap" role="status" aria-live="polite">
    <div className="loading-label">
      <span>{label}</span>
    </div>
    <div className="loading-bar">
      {Array.from({ length: 12 }).map((_, idx) => (
        <span
          key={idx}
          className="loading-segment"
          style={{ animationDelay: `${idx * 0.08}s` }}
        />
      ))}
    </div>
  </div>
)

const RecipeCard = ({ recipe, onSelect }) => (
  <button
    className="recipe-card"
    onClick={() => onSelect(recipe)}
    aria-label={`Open ${recipe.name} details`}
  >
    <div className="card-media">
      <img src={recipe.thumbnail} alt={recipe.name} loading="lazy" />
      <div className="media-overlay" />
    </div>
    <div className="card-body">
      <p className="card-pill">{recipe.category || 'Recipe'}</p>
      <h3>{recipe.name}</h3>
      <p className="card-meta">
        {recipe.area ? `${recipe.area} cuisine` : 'Ingredient match'}
      </p>
      <p className="card-calorie">~{recipe.calories} kcal</p>
    </div>
  </button>
)

const StepsModal = ({ recipe, onClose, loading }) => {
  const steps = useMemo(() => {
    if (!recipe?.instructions) return []
    return recipe.instructions
      .split('\n')
      .map((step) => step.trim())
      .filter(Boolean)
  }, [recipe])

  if (!recipe) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="card-pill subtle">Step by step</p>
            <h2>{recipe.name}</h2>
          </div>
          <button className="ghost" onClick={onClose} aria-label="Close">
            Close
          </button>
        </div>
        {loading ? (
          <LoadingBar label="Preparing steps" />
        ) : (
          <ol className="steps-list">
            {steps.length === 0 ? (
              <li>No step data found for this recipe.</li>
            ) : (
              steps.map((step, idx) => <li key={idx}>{step}</li>)
            )}
          </ol>
        )}
      </div>
    </div>
  )
}

function App() {
  const [query, setQuery] = useState('')
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)
  const [stepsLoading, setStepsLoading] = useState(false)

  const performSearch = async (value) => {
    const trimmed = value.trim()
    if (!trimmed) {
      setError('Please enter at least one ingredient.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const res = await fetch(
        `/api/search?ingredients=${encodeURIComponent(trimmed)}`
      )
      if (!res.ok) throw new Error('Failed to fetch recipes.')
      const data = await res.json()
      const normalized = (data?.meals || []).slice(0, 8).map((meal) => {
        const calories =
          220 + (Number(String(meal.idMeal).slice(-3)) % 350)
        return {
          id: meal.idMeal,
          name: meal.strMeal,
          thumbnail: meal.strMealThumb,
          area: meal.strArea,
          category: meal.strCategory,
          calories,
        }
      })
      setRecipes(normalized)
      if (normalized.length === 0) {
        setError('No recipes found for these ingredients.')
      }
    } catch (err) {
      setError(err.message || 'Something went wrong while searching.')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (event) => {
    event.preventDefault()
    performSearch(query)
  }

  const fetchSteps = async (recipe) => {
    setStepsLoading(true)
    setSelected({ ...recipe, instructions: '' })
    try {
      const res = await fetch(`/api/recipes/${recipe.id}`)
      if (!res.ok) throw new Error('Failed to fetch steps.')
      const data = await res.json()
      const meal = data?.meals?.[0]
      setSelected((prev) => ({
        ...prev,
        instructions: meal?.strInstructions || '',
      }))
    } catch (err) {
      setSelected((prev) => ({
        ...prev,
        instructions: `Error: ${err.message}`,
      }))
    } finally {
      setStepsLoading(false)
    }
  }

  useEffect(() => {
    // Prefill sample search on load
    const prefill = 'chicken'
    setQuery(prefill)
    performSearch(prefill)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="badge">NutriChef • Recipe Explorer</p>
          <h1>
            Drop your ingredients,{' '}
            <span className="highlight">play and cook.</span>
          </h1>
          <p className="lede">
            Type your pantry items, browse recipe cards; click a card to open a
            step-by-step guide. Pixel blocks and smiling avocados keep things
            light.
          </p>
          <form className="search" onSubmit={handleSearch}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ingredientsPlaceholder}
              aria-label="Search by ingredients"
            />
            <button type="submit" className="accent">
              Find recipes
            </button>
          </form>
          <p className="hint">Try: "chicken, rice, garlic"</p>
        </div>
        <div className="hero-card">
          <p className="mini-title">Pixel vibes</p>
          <h3>API search + loading blocks</h3>
          <div className="pixel-bar-preview">
            <LoadingBar label="Loading" />
          </div>
        </div>
      </header>

      <main>
        {loading ? (
          <div className="loading-block">
            <LoadingBar label="Fetching recipes" />
            <p>Scanning for matches to your ingredients...</p>
          </div>
        ) : (
          <>
            {error && <div className="error">{error}</div>}
            <div className="grid">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onSelect={fetchSteps}
                />
              ))}
            </div>
            {recipes.length === 0 && !error && (
              <div className="empty">
                <p>Enter ingredients and hit "Find recipes" to start.</p>
                <p>
                  Example: <span>pasta, cheese</span>
                </p>
              </div>
            )}
          </>
        )}
      </main>

      <StepsModal
        recipe={selected}
        onClose={() => setSelected(null)}
        loading={stepsLoading}
      />
    </div>
  )
}

export default App
