import { Form, TextArea } from 'semantic-ui-react'
import TagInput from './TagInput'
export default function QuestionForm({ value, onChange }) {
  const set = (k, v) => onChange({ ...value, [k]: v })
  return (
    <Form>
      <Form.Input required label="Title" placeholder="Enter a clear question title" value={value.title} onChange={(_, d) => set('title', d.value)} />
      <Form.Field required control={TextArea} rows={6} label="Details" placeholder="Describe the problem, what you tried, and expected behaviour…" value={value.details} onChange={(_, d) => set('details', d.value)} />
      <TagInput value={value.tags} onChange={(tags) => set('tags', tags)} />
    </Form>
  )
}
