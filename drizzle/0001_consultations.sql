CREATE TABLE "consultations" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "consultations_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"userEmail" varchar(255) NOT NULL,
	"doctorSlug" varchar(100) NOT NULL,
	"doctorName" varchar(255) NOT NULL,
	"summary" text,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
