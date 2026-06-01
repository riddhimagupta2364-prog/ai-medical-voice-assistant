"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import DoctorPortrait from "@/components/doctors/doctor-portrait";
import { Button } from "@/components/ui/button";
import type { SpecialistDoctor } from "@/lib/constants/doctors";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type BrowserSpeechRecognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult:
    | ((event: {
        results: { [i: number]: { [j: number]: { transcript: string } } };
      }) => void)
    | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

type VoiceConsultationProps = {
  doctor: SpecialistDoctor;
};

export default function VoiceConsultation({ doctor }: VoiceConsultationProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, []);

  const addAssistantMessage = useCallback(
    (content: string) => {
      setMessages((prev) => [...prev, { role: "assistant", content }]);
      speak(content);
    },
    [speak]
  );

  const sendToDoctor = useCallback(
    async (userText: string, history: Message[]) => {
      const res = await fetch("/api/consultation/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorSlug: doctor.slug,
          message: userText,
          history,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Chat failed");
      addAssistantMessage(data.reply);
    },
    [addAssistantMessage, doctor.slug]
  );

  useEffect(() => {
    const greeting = `Hello, I'm ${doctor.name}, your ${doctor.specialty}. How can I help you today?`;
    setMessages([{ role: "assistant", content: greeting }]);
    speak(greeting);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doctor.slug]);

  useEffect(() => {
    const win = window as Window & {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SpeechRecognitionCtor =
      win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim();
      if (!transcript) return;

      setMessages((prev) => {
        const next: Message[] = [...prev, { role: "user", content: transcript }];
        void sendToDoctor(transcript, next);
        return next;
      });
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      window.speechSynthesis?.cancel();
    };
  }, [sendToDoctor]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
      return;
    }

    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    recognition.start();
    setIsListening(true);
  };

  const endConsultation = async () => {
    setIsSaving(true);
    try {
      const summary = messages
        .map((m) => `${m.role}: ${m.content}`)
        .join("\n");

      await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorSlug: doctor.slug,
          summary,
        }),
      });

      router.push("/dashboard");
      router.refresh();
    } catch {
      alert("Could not save consultation. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const statusLabel = isListening
    ? "Listening..."
    : isSpeaking
      ? "Doctor is speaking..."
      : "Tap the microphone to speak";

  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-3xl flex-col">
      <div className="mb-6 flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm">
        <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
          <DoctorPortrait
            slug={doctor.slug}
            src={doctor.image}
            alt={doctor.name}
            variant="avatar"
            priority
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">
            Live consultation
          </p>
          <h1 className="truncate text-xl font-semibold text-foreground">
            {doctor.name}
          </h1>
          <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
        </div>
        {doctor.premium && (
          <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            Premium
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((msg, i) => (
            <div
              key={`${msg.role}-${i}`}
              className={cn(
                "flex",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-border bg-muted/40 p-5">
          <p className="mb-4 text-center text-sm font-medium text-muted-foreground">
            {statusLabel}
          </p>

          {!speechSupported && (
            <p className="mb-3 text-center text-xs text-amber-600">
              Voice input works best in Chrome or Edge.
            </p>
          )}

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={toggleListening}
              disabled={!speechSupported || isSpeaking}
              className={cn(
                "flex h-16 w-16 items-center justify-center rounded-full text-2xl text-white shadow-lg transition-transform",
                isListening
                  ? "animate-pulse bg-red-500 hover:bg-red-600"
                  : "bg-emerald-500 hover:scale-105 hover:bg-emerald-600",
                "disabled:opacity-50"
              )}
              aria-label={isListening ? "Stop listening" : "Start listening"}
            >
              <span aria-hidden>🎤</span>
            </button>

            <Button
              type="button"
              variant="outline"
              onClick={endConsultation}
              disabled={isSaving || messages.length < 2}
            >
              {isSaving ? "Saving..." : "End consultation"}
            </Button>

            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard">Back to dashboard</Link>
            </Button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        This AI assistant provides general guidance only and is not a substitute
        for professional medical diagnosis.
      </p>
    </div>
  );
}
