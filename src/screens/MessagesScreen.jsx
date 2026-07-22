export default function MessagesScreen() {
  return (
    <>
      <div className="screen-header" style={{ paddingBottom: 10 }}>
        <span className="screen-title">Messages</span>
      </div>
      <div className="empty-state">
        <div className="empty-state__icon">
          <div className="empty-state__icon-dot" />
        </div>
        <div className="empty-state__title">No messages yet</div>
        <div className="empty-state__body">
          Conversations with neighbors you connect with will show up here.
        </div>
      </div>
    </>
  );
}
