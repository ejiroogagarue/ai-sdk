"use client";

import { useCompletion } from "@ai-sdk/react";

export default function StreamPage() {
  const {
    input,
    handleInputChange,
    handleSubmit,
    completion,
    isLoading,
    error,
    setInput,
    stop,
  } = useCompletion({
    api: "/api/stream",
  });
  return (
    <div>
      {/* Display area for streaming text will go here */}
      {error && <div>{error.message}</div>}
      {isLoading && !completion && <div>Loading...</div>}
      {completion && <div>{completion}</div>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setInput("");
          handleSubmit(e);
        }}
      >
        <div>
          <input
            placeholder="Ask me anything... "
            value={input}
            onChange={handleInputChange}
          />
          {isLoading ? (
            <button onClick={stop} className="">
              Stop
            </button>
          ) : (
            <button type="submit" disabled={isLoading}>
              Send
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
