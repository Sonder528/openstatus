"use client";

import {
  EmptyStateAction,
  EmptyStateActions,
  EmptyStateContainer,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@/components/content/empty-state";
import {
  Section,
  SectionDescription,
  SectionGroup,
  SectionHeader,
  SectionTitle,
} from "@/components/content/section";
import { Activity, PanelTop, Plus } from "lucide-react";
import Link from "next/link";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <SectionGroup>
        <Section>
          <SectionHeader>
            <SectionTitle>Demo: Empty State Components</SectionTitle>
            <SectionDescription>
              This is a demo of the empty state components I modified.
            </SectionDescription>
          </SectionHeader>
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle>Monitors Empty State</SectionTitle>
            <SectionDescription>
              What users see when they have no monitors.
            </SectionDescription>
          </SectionHeader>
          <EmptyStateContainer>
            <EmptyStateIcon icon={Activity} />
            <EmptyStateTitle>No monitors yet</EmptyStateTitle>
            <EmptyStateDescription>
              Start monitoring your websites and APIs to track uptime,
              response time, and receive alerts when downtime occurs.
            </EmptyStateDescription>
            <EmptyStateActions>
              <EmptyStateAction asChild>
                <Link href="/monitors/create">
                  <Plus className="size-4" />
                  Create Monitor
                </Link>
              </EmptyStateAction>
            </EmptyStateActions>
          </EmptyStateContainer>
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle>Status Pages Empty State</SectionTitle>
            <SectionDescription>
              What users see when they have no status pages.
            </SectionDescription>
          </SectionHeader>
          <EmptyStateContainer>
            <EmptyStateIcon icon={PanelTop} />
            <EmptyStateTitle>No status pages yet</EmptyStateTitle>
            <EmptyStateDescription>
              Create a public status page to keep your users informed about
              your system health, incidents, and scheduled maintenances.
            </EmptyStateDescription>
            <EmptyStateActions>
              <EmptyStateAction asChild>
                <Link href="/status-pages/create">
                  <Plus className="size-4" />
                  Create Status Page
                </Link>
              </EmptyStateAction>
            </EmptyStateActions>
          </EmptyStateContainer>
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle>Changes Summary</SectionTitle>
          </SectionHeader>
          <div className="grid gap-4">
            <div className="rounded-lg border border-border p-4">
              <h3 className="font-semibold text-foreground mb-2">
                1. Enhanced EmptyState Components
              </h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Added EmptyStateIcon - circular icon container</li>
                <li>Added EmptyStateActions - button container</li>
                <li>Added EmptyStateAction - pre-styled button</li>
                <li>Updated EmptyStateContainer - more padding (p-4 → p-8)</li>
                <li>Updated EmptyStateTitle - now with font-semibold</li>
              </ul>
            </div>

            <div className="rounded-lg border border-border p-4">
              <h3 className="font-semibold text-foreground mb-2">
                2. Monitors List Empty State
              </h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>
                  Added check: if monitors.length === 0, show empty state
                </li>
                <li>Icon: Activity (represents monitoring)</li>
                <li>Title: "No monitors yet"</li>
                <li>
                  Description: Explains the value of creating monitors
                </li>
                <li>Button: "Create Monitor" links to /monitors/create</li>
              </ul>
            </div>

            <div className="rounded-lg border border-border p-4">
              <h3 className="font-semibold text-foreground mb-2">
                3. Status Pages List Empty State + Structure Fix
              </h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>
                  Added check: if statusPages.length === 0, show empty state
                </li>
                <li>Icon: PanelTop (represents a page/panel)</li>
                <li>Title: "No status pages yet"</li>
                <li>
                  Description: Explains the value of creating status pages
                </li>
                <li>
                  Button: "Create Status Page" links to /status-pages/create
                </li>
                <li className="text-destructive">
                  Fixed: DataTable was incorrectly nested inside SectionHeader
                  (moved to proper Section structure)
                </li>
              </ul>
            </div>
          </div>
        </Section>
      </SectionGroup>
    </div>
  );
}
