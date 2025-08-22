import { useState, useMemo } from 'react'
import {
  Container, Grid, Segment, Header, Divider, Button, Message, Icon
} from 'semantic-ui-react'
import PostTypeToggle from '../components/PostTypeToggle'
import QuestionForm from '../components/QuestionForm'
import ArticleForm from '../components/ArticleForm'
import Preview from '../components/Preview'
import HeaderBar from '../components/HeaderBar'

export default function PostPage() {
  const [postType, setPostType] = useState('question')

  const [questionData, setQuestionData] = useState({ title: '', details: '', tags: [] })
  const [articleData, setArticleData] = useState({ title: '', description: '', content: '', tags: [] })
  const [notice, setNotice] = useState(null)

  const isValid = useMemo(() => {
    return postType === 'question'
      ? questionData.title.trim() && questionData.details.trim()
      : articleData.title.trim() && articleData.content.trim()
  }, [postType, questionData, articleData])

  const previewData =
    postType === 'question'
      ? {
          type: 'Question',
          title: questionData.title,
          subtitle: questionData.tags?.length ? `Tags: ${questionData.tags.join(', ')}` : '',
          body: questionData.details,
        }
      : {
          type: 'Article',
          title: articleData.title,
          subtitle: articleData.description,
          body: articleData.content,
          tags: articleData.tags,
        }

        const handlePost = () => {
            const payload =
              postType === 'question' ? { postType, ...questionData } : { postType, ...articleData }
          
            console.log('POST payload (mock):', payload)
          
            // Show the dialog like your friend's demo
            window.alert('Post submitted successfully! (Note: Data is not saved to database in this version)')
          
            // Keep the in-page success banner too (optional)
            setNotice({ type: 'success', text: `Your ${postType} is ready (mock).` })
          
            // Optional: clear the form after submit
            // setQuestionData({ title: '', details: '', tags: [] })
            // setArticleData({ title: '', description: '', content: '', tags: [] })
          }

  return (
    <>
      {/* Top header with search + buttons (left) and Deakin (right) */}
      <HeaderBar />

      <Container style={{ marginTop: 24, marginBottom: 48 }}>
        {/* Post type selector card */}
        <Segment raised className="app-card">
          <Header as="h4" content="Post Type" />
          <PostTypeToggle value={postType} onChange={setPostType} />
        </Segment>

        <Grid stackable columns={2}>
          <Grid.Column width={10}>
            <Segment raised className="app-card">
              <Header
                as="h3"
                content={postType === 'question' ? 'Question Details' : 'Article Details'}
              />
              {postType === 'question' ? (
                <QuestionForm value={questionData} onChange={setQuestionData} />
              ) : (
                <ArticleForm value={articleData} onChange={setArticleData} />
              )}
              <Divider />
              <Button primary icon labelPosition="left" onClick={handlePost} disabled={!isValid}>
                <Icon name="send" /> Post
              </Button>
              {!isValid && (
                <Message warning size="small" style={{ marginTop: 12 }}>
                  Please complete the required fields before posting.
                </Message>
              )}
              {notice?.type === 'success' && (
                <Message positive icon="check" content={notice.text} style={{ marginTop: 12 }} />
              )}
            </Segment>
          </Grid.Column>

          <Grid.Column width={6}>
            <Segment raised className="app-card">
              <Header as="h3" content="Live Preview" />
              <Preview data={previewData} />
            </Segment>
          </Grid.Column>
        </Grid>
      </Container>
    </>
  )
}
