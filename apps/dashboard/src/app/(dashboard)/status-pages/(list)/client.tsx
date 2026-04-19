"use client";

import { Note, NoteButton } from "@/components/common/note";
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
import { columns } from "@/components/data-table/status-pages/columns";
import { DataTable } from "@/components/ui/data-table/data-table";
import { DataTablePaginationSimple } from "@/components/ui/data-table/data-table-pagination";
import { useTRPC } from "@/lib/trpc/client";
import { useQuery } from "@tanstack/react-query";
import { Palette, PanelTop, Plus } from "lucide-react";
import Link from "next/link";

export function Client() {
  const trpc = useTRPC();
  const { data: statusPages } = useQuery(trpc.page.list.queryOptions());

  // TODO: add skeleton
  if (!statusPages) return null;

  const hasStatusPages = statusPages.length > 0;

  if (!hasStatusPages) {
    return (
      <SectionGroup>
        <Note>
          <Palette />
          Create your own custom themes for your status pages.
          <NoteButton variant="default" asChild>
            <Link href="https://themes.openstatus.dev" target="_blank">
              Learn more
            </Link>
          </NoteButton>
        </Note>
        <Section>
          <SectionHeader>
            <SectionTitle>Status Pages</SectionTitle>
            <SectionDescription>
              Create and manage your status pages.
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
      </SectionGroup>
    );
  }

  return (
    <SectionGroup>
      <Note>
        <Palette />
        Create your own custom themes for your status pages.
        <NoteButton variant="default" asChild>
          <Link href="https://themes.openstatus.dev" target="_blank">
            Learn more
          </Link>
        </NoteButton>
      </Note>
      <Section>
        <SectionHeader>
          <SectionTitle>Status Pages</SectionTitle>
          <SectionDescription>
            Create and manage your status pages.
          </SectionDescription>
        </SectionHeader>
        <DataTable
          columns={columns}
          data={statusPages}
          paginationComponent={DataTablePaginationSimple}
        />
      </Section>
    </SectionGroup>
  );
}
