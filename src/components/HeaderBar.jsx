import { Container, Menu, Input, Button, Image } from 'semantic-ui-react'

export default function HeaderBar() {
  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 1000, padding: '12px 0', background: 'var(--app-bg)' }}>
      <Container>
        <Menu secondary style={{ background: '#fff', borderRadius: 14, padding: '8px 12px',
                                 boxShadow: '0 6px 20px rgba(0,0,0,0.08)' }}>
          {/* LEFT: search + buttons */}
          <Menu.Menu position="left" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Input icon="search" placeholder="Search..." style={{ minWidth: 260 }} />
            <Button basic icon="plus" content="Post" />
            <Button primary icon="user" content="Login" />
          </Menu.Menu>

          {/* RIGHT: Deakin logo + name */}
<Menu.Menu position="right" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
  <Image
    src="/deakin-logo.png"
    alt="Deakin University"
    style={{ height: 40, width: 'auto' }}   // ⬅️ tweak 36–48 to taste
  />
  <strong style={{ letterSpacing: 1 }}>DEAKIN UNIVERSITY</strong>
</Menu.Menu>

        </Menu>
      </Container>
    </div>
  )
}
