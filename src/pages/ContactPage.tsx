import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

function ContactPage() {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    axios
      .get<Comment[]>("https://jsonplaceholder.typicode.com/comments?_limit=9")
      .then((res) => setComments(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <Navbar />

      <div className="min-h-screen py-12 mt-[80px]">
        <div className="newcontainer">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="p-6 rounded-2xl shadow-md hover:shadow-xl 
                           transition-all duration-300 hover:-translate-y-2 cursor-pointer border"
                style={{
                  backgroundColor: "var(--back-grey)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div
                  className="h-1 w-12 mb-4 rounded"
                  style={{ backgroundColor: "var(--card-accent)" }}
                />

                <h2 className="font-semibold text-lg mb-2">
                  {comment.name}
                </h2>

                <p
                  className="text-sm mb-3 font-medium"
                  style={{ color: "var(--email-color)" }}
                >
                  {comment.email}
                </p>

                <p className="text-sm leading-relaxed whitespace-pre-line opacity-80">
                  {comment.body}
                </p>

                <div className="mt-5 text-xs opacity-60">
                  Post ID: {comment.postId}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;