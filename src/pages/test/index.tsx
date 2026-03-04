import { Link } from 'react-router-dom'

export default function TestPage() {
  return (
    <div>
      <h1>Test page</h1>
      <p>
        <Link to="/">Back home</Link>
      </p>
    </div>
  )
}
