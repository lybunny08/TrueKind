"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLongIcon } from "@/components/home/HomeIcons";

const schema = z.object({ email: z.string().email("Please enter a valid email") });
type FormData = z.infer<typeof schema>;

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const submit = handleSubmit(async (data: FormData) => {
    if (isSubmitting) return;
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"}/newsletter/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, tags: "newsletter" }),
      });
      if (!response.ok) throw new Error("Subscription failed");
      setStatus("success");
      setMessage("Thank you for subscribing!");
      reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Subscription failed");
    }
  });

  const feedback = message || errors.email?.message;

  return (
    <>
      <input type="hidden" name="contact[tags]" value="newsletter" />
      <input
        type="email"
        {...register("email")}
        name="contact[email]"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="Newsletter-error--newsletter"
        autoCorrect="off"
        autoCapitalize="off"
        autoComplete="email"
        placeholder="Enter your email"
        required
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            void submit();
          }
        }}
      />
      <button
        type="submit"
        name="commit"
        data-clone="true"
        className="footer__submit flex-center flex-column icon-clone magnet"
        onClick={() => void submit()}
      >
        <div className="arrowlong">
          <ArrowLongIcon />
          <ArrowLongIcon />
        </div>
        <span className="text-underline mt-3 text-uppercase text-gray2">
          {isSubmitting ? "..." : "Subscribe"}
        </span>
      </button>
      <div className="border" />
      <p className="text-gray3 font-small maxwidth-0">
        No Spam, only quality articles to help you be more radient. You can opt out anytime.
      </p>
      {feedback && (
        <p className={`newsletter-form__message font-small ${status === "success" ? "text-green-400" : "text-red-400"}`}>
          {feedback}
        </p>
      )}
    </>
  );
}
