import Link from "next/link";
import { Button, Result } from "antd";

export default function NotFound() {
  return (
    <Result
      status="404"
      title="Album not found"
      subTitle="It may have dropped out of the Top 100."
      extra={
        <Link href="/">
          <Button type="primary">Back home</Button>
        </Link>
      }
    />
  );
}
