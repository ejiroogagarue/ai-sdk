"use client";
import React, { useState } from "react";

export default function CompletionPage() {
    const [prompt, setPrompt] = useState(""); // user input 
    const [completion, setCompletion] = useState("")// AI response
    const [isLoading, setIsLoading] = useState(false); // loading flag
    const  [error, setError] = useState<string | null>(null);

    const complete = async(e: React.FormEvent) => {
        e.preventDefault();

        setIsLoading(true);
        setPrompt("");

        try{
            const response = await fetch("/api/completion", {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({ prompt })
            })

            const data = await response.json()

            if(!response.ok) {
               throw new Error(data.error || "Something went wrong"); 
            }
            setCompletion(data.text);
        } catch(error){
            console.log("Error:", error)
            setError(error instanceof Error ? error.message : "Something went wrong. Please try again")
        }finally {
            setIsLoading(false);
        }
    }

    return (
        <div>
            {/* Display area for completion will go here  */}

            {error && <div className="">{error}</div>}

            {
                isLoading ?  (
                    <div>Loading...</div>
                ) : completion ? (
                    <div className="">{completion}</div>
                ) : null
            }

            <form onSubmit={complete}>
                <div>
                    <input placeholder="How can I help you?" value={prompt} onChange={(e) => setPrompt(e.target.value)}/>
                    <button type="submit" disabled={isLoading}>Send</button>
                </div>
            </form>
        </div>
    )
}