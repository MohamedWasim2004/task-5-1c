import { Form, TextArea } from 'semantic-ui-react'
import TagInput from './TagInput'
export default function ArticleForm({ value, onChange }) {
  const set = (k, v) => onChange({ ...value, [k]: v })
  return (
    <Form>
      <Form.Input required label="Title" placeholder="Enter an article title" value={value.title} onChange={(_, d) => set('title', d.value)} />
      <Form.Input label="Short Description" placeholder="A brief summary shown above the content" value={value.description} onChange={(_, d) => set('description', d.value)} />
      <Form.Field required control={TextArea} rows={10} label="Content" placeholder="Write your article content here…" value={value.content} onChange={(_, d) => set('content', d.value)} />
      <TagInput value={value.tags} onChange={(tags) => set('tags', tags)} />
    </Form>
  )
}
