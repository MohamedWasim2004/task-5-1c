import { Header, Label, Divider } from 'semantic-ui-react'
export default function Preview({ data }) {
  if (!data?.title && !data?.body) return <p>Start typing to see a live preview here.</p>
  return (
    <div>
      <Label color="blue" basic content={data.type || 'Post'} />
      <Header as="h2" style={{ marginTop: 8 }}>{data.title || '(Untitled)'}</Header>
      {data.subtitle ? <p style={{ color: 'rgba(0,0,0,.6)' }}>{data.subtitle}</p> : null}
      <Divider />
      <div style={{ whiteSpace: 'pre-wrap' }}>{data.body || '(No content yet)'}</div>
    </div>
  )
}
