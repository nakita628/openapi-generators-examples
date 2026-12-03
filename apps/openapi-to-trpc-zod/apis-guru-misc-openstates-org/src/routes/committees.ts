import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  CommitteeListSchema,
  CommitteeSchema,
  OrgClassificationSchema,
} from '../components'

const t = initTRPC.create()

export const committeesRouter = t.router({
  getCommittees: t.procedure
    .input(
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        classification: CommitteeClassificationSchema.exactOptional(),
        parent: z
          .string()
          .meta({ description: 'ocd-organization ID of parent committee.' })
          .exactOptional(),
        chamber: OrgClassificationSchema.meta({
          description: 'Chamber of committee, generally upper or lower.',
        }).exactOptional(),
        include: z
          .array(CommitteeIncludeSchema)
          .default([])
          .meta({ description: 'Additional includes for the Committee response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(20).exactOptional(),
      }),
    )
    .output(CommitteeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteesCommitteeId: t.procedure
    .input(
      z.object({
        committee_id: z.string(),
        include: z
          .array(CommitteeIncludeSchema)
          .default([])
          .meta({ description: 'Additional includes for the Committee response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(CommitteeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
