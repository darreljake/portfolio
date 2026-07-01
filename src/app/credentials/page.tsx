import Image from "next/image";
import { credentials, type CredentialCategory } from "@/data/credentials";

const categoryOrder: CredentialCategory[] = ["Experience", "Certifications", "Education"];

export default function CredentialsPage() {
  return (
    <div className="flex flex-col flex-1 items-center bg-background">
      <main className="flex w-full max-w-3xl flex-col gap-12 px-6 py-16 sm:px-10">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl font-medium text-foreground">
          Credentials &amp; Experience
        </h1>

        {categoryOrder.map((category) => {
          const items = credentials.filter((c) => c.category === category);
          if (items.length === 0) return null;

          return (
            <section key={category} className="flex flex-col gap-6">
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-medium text-foreground">
                {category}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {items.map((credential) => (
                  <div
                    key={credential.title}
                    className="flex flex-col gap-3 rounded-lg border border-card-border bg-card p-6 shadow-sm"
                  >
                    <div className="flex items-start gap-4">
                      {credential.badgeImage && (
                        <div className="relative h-16 w-16 shrink-0">
                          <Image
                            src={credential.badgeImage}
                            alt={`${credential.title} badge`}
                            fill
                            className="object-contain"
                          />
                        </div>
                      )}
                      <div className="flex flex-col gap-1">
                        <h3 className="font-[family-name:var(--font-heading)] text-lg font-medium text-foreground">
                          {credential.title}
                        </h3>
                        <p className="text-sm text-ink-muted">
                          {credential.issuer} · {credential.date}
                        </p>
                      </div>
                    </div>
                    {credential.description && (
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {credential.description}
                      </p>
                    )}
                    <div className="mt-1 flex gap-5 text-sm font-medium">
                      {credential.link && (
                        <a
                          href={credential.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-accent decoration-2 underline-offset-4 text-foreground transition-colors hover:text-accent"
                        >
                          Verify
                        </a>
                      )}
                      {credential.certificateImage && (
                        <a
                          href={credential.certificateImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-accent decoration-2 underline-offset-4 text-foreground transition-colors hover:text-accent"
                        >
                          Certificate
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
