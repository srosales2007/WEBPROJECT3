"use client";

import { Mail, MapPin, Phone, Plus, Search, Star } from "lucide-react";
import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/shared/section-heading";
import { WindowPanel } from "@/components/shared/window-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { contacts } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

const filters = ["All", "Lead", "Pilot", "Active", "Retainer"] as const;

export function ContactsScreen() {
  const [selectedId, setSelectedId] = useState(contacts[0].id);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const { openQuickAction } = useWorkspace();

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesFilter = filter === "All" ? true : contact.status === filter;
      const matchesQuery = `${contact.name} ${contact.company} ${contact.owner} ${contact.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const selectedContact =
    filteredContacts.find((contact) => contact.id === selectedId) ?? filteredContacts[0];

  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <Button onClick={() => openQuickAction("lead")}>
            <Plus className="h-4 w-4" />
            Add contact
          </Button>
        }
        detail="The CRM area is built as a real operator workspace: searchable, filterable, and always in a list-detail flow so nothing feels dead or isolated."
        eyebrow="CRM"
        title="Contacts, lead health, and account context."
      />

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <WindowPanel
          actions={<Badge variant="brand">{filteredContacts.length} visible</Badge>}
          badge={<Badge variant="neutral">Searchable list</Badge>}
          subtitle="Filter by lifecycle stage, open a row, and inspect notes without leaving the CRM surface."
          title="Lead registry"
        >
          <div className="mb-4 flex flex-col gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input
                className="pl-11"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search contacts, accounts, or owners"
                value={query}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((option) => (
                <button
                  className={cn(
                    "rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition",
                    filter === option
                      ? "border-brand/18 bg-brand text-white"
                      : "border-border bg-white/80 text-muted hover:border-brand/16 hover:text-ink",
                  )}
                  key={option}
                  onClick={() => setFilter(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredContacts.map((contact) => (
              <button
                className={cn(
                  "grid w-full gap-3 rounded-[24px] border p-4 text-left transition md:grid-cols-[1.25fr_0.85fr]",
                  selectedContact?.id === contact.id
                    ? "border-brand/18 bg-brand/8 shadow-[0_18px_60px_-42px_rgba(41,83,255,0.55)]"
                    : "border-border bg-white/84 hover:border-brand/14 hover:bg-white",
                )}
                key={contact.id}
                onClick={() => setSelectedId(contact.id)}
                type="button"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <p className="font-display text-xl font-semibold tracking-[-0.05em] text-ink">
                      {contact.name}
                    </p>
                    <Badge
                      variant={
                        contact.health === "Hot"
                          ? "accent"
                          : contact.health === "Watch"
                            ? "lime"
                            : "brand"
                      }
                    >
                      {contact.health}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {contact.company} · {contact.owner}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {contact.tags.map((tag) => (
                      <Badge key={tag} variant="neutral">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm text-muted">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                      Value
                    </p>
                    <p className="mt-1 font-semibold text-ink">{contact.value}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                      Stage
                    </p>
                    <p className="mt-1 font-semibold text-ink">{contact.stage}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                      Last touch
                    </p>
                    <p className="mt-1 font-semibold text-ink">{contact.lastTouch}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                      Score
                    </p>
                    <p className="mt-1 flex items-center gap-1 font-semibold text-ink">
                      <Star className="h-3.5 w-3.5 text-accent" />
                      {contact.score}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </WindowPanel>

        {selectedContact ? (
          <WindowPanel
            actions={<Badge variant="accent">{selectedContact.status}</Badge>}
            badge={<Badge variant="brand">Profile view</Badge>}
            subtitle="Use tabs to move between overview context, notes, and recent account activity."
            title={selectedContact.company}
          >
            <div className="rounded-[24px] border border-brand/15 bg-brand/7 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                    {selectedContact.name}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {selectedContact.owner} · {selectedContact.stage}
                  </p>
                </div>
                <Button onClick={() => openQuickAction("task")} variant="secondary">
                  Add note
                </Button>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-[20px] border border-white/70 bg-white/80 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Contact
                  </p>
                  <div className="mt-3 space-y-2 text-sm text-ink">
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted" />
                      {selectedContact.email}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted" />
                      {selectedContact.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted" />
                      {selectedContact.location}
                    </p>
                  </div>
                </div>
                <div className="rounded-[20px] border border-white/70 bg-white/80 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Commercial
                  </p>
                  <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                    {selectedContact.value}
                  </p>
                  <p className="mt-2 text-sm text-muted">Next step: {selectedContact.nextStep}</p>
                </div>
                <div className="rounded-[20px] border border-white/70 bg-white/80 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Fit score
                  </p>
                  <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                    {selectedContact.score}
                  </p>
                  <p className="mt-2 text-sm text-muted">Stable engagement and strong intent fit.</p>
                </div>
              </div>
            </div>

            <Tabs className="mt-5" defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
              </TabsList>
              <TabsContent className="mt-4 space-y-3" value="overview">
                {selectedContact.notes.map((note) => (
                  <div className="rounded-[22px] border border-border bg-white/82 p-4" key={note}>
                    <p className="text-sm leading-7 text-muted">{note}</p>
                  </div>
                ))}
              </TabsContent>
              <TabsContent className="mt-4 space-y-3" value="notes">
                {[
                  "Needs lightweight finance language for AI usage caps.",
                  "Owner asked for a branded onboarding checklist before kickoff.",
                  "Potential expansion path into approvals and report exports.",
                ].map((note) => (
                  <button
                    className="w-full rounded-[22px] border border-border bg-white/82 p-4 text-left transition hover:border-brand/16 hover:bg-white"
                    key={note}
                    onClick={() => openQuickAction("task")}
                    type="button"
                  >
                    <p className="text-sm leading-7 text-muted">{note}</p>
                  </button>
                ))}
              </TabsContent>
              <TabsContent className="mt-4 space-y-3" value="timeline">
                {selectedContact.timeline.map((event) => (
                  <div className="rounded-[22px] border border-border bg-white/82 p-4" key={event.title}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-ink">{event.title}</p>
                      <Badge variant="neutral">{event.date}</Badge>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted">{event.detail}</p>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </WindowPanel>
        ) : null}
      </div>
    </div>
  );
}
