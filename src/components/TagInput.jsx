import { Form } from 'semantic-ui-react'
export default function TagInput({ value = [], onChange, label = 'Tags (comma-separated)' }) {
  const text = value.join(', ')
  const handleChange = (_, data) => {
    const arr = (data.value || '').split(',').map(t => t.trim()).filter(Boolean)
    onChange(arr)
  }
  return <Form.Input label={label} placeholder="e.g. react, hooks, forms" value={text} onChange={handleChange} />
}
