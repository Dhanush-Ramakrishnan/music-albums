"use client";

import { Button, Result } from "antd";

export default function Error({ error, reset }) {
  return (
    <Result
      status="error"
      title="Couldn't load albums"
      subTitle={error?.message ?? "Something went wrong."}
      extra={
        <Button type="primary" onClick={reset}>
          Try again
        </Button>
      }
    />
  );
}
