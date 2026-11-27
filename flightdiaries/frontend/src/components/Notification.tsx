interface NotificationProps {
  errorMessage: string | null;
}

const Notification = ({ errorMessage }: NotificationProps) => {
  if (!errorMessage) {
    return null;
  }

  return <div style={{ color: "red" }}>{errorMessage}</div>;
};

export default Notification;
