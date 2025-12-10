import express from 'express'
import cors from 'cors'
import fetch from 'node-fetch'

const app = express()
const PORT = process.env.PORT || 4000
const THEMEAL_BASE = 'https://www.themealdb.com/api/json/v1/1'

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/search', async (req, res) => {
  const ingredients = (req.query.ingredients || '').trim()
  if (!ingredients) {
    return res.status(400).json({ error: 'ingredients is required' })
  }

  try {
    const url = `${THEMEAL_BASE}/filter.php?i=${encodeURIComponent(ingredients)}`
    const apiRes = await fetch(url)
    if (!apiRes.ok) throw new Error('Failed to fetch recipes')
    const data = await apiRes.json()
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: err.message || 'Upstream error' })
  }
})

app.get('/api/recipes/:id', async (req, res) => {
  const { id } = req.params
  if (!id) return res.status(400).json({ error: 'id is required' })

  try {
    const url = `${THEMEAL_BASE}/lookup.php?i=${encodeURIComponent(id)}`
    const apiRes = await fetch(url)
    if (!apiRes.ok) throw new Error('Failed to fetch recipe detail')
    const data = await apiRes.json()
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: err.message || 'Upstream error' })
  }
})

app.listen(PORT, () => {
  console.log(`NutriChef API proxy running on http://localhost:${PORT}`)
})
