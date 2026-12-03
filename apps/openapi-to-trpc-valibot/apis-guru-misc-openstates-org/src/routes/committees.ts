import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        classification: v.optional(CommitteeClassificationSchema),
        parent: v.optional(
          v.pipe(v.string(), v.description('ocd-organization ID of parent committee.')),
        ),
        chamber: v.optional(
          v.pipe(
            OrgClassificationSchema,
            v.description('Chamber of committee, generally upper or lower.'),
          ),
        ),
        include: v.pipe(
          v.optional(v.array(CommitteeIncludeSchema), []),
          v.description('Additional includes for the Committee response.'),
        ),
        apikey: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
    )
    .output(CommitteeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteesCommitteeId: t.procedure
    .input(
      v.object({
        committee_id: v.string(),
        include: v.pipe(
          v.optional(v.array(CommitteeIncludeSchema), []),
          v.description('Additional includes for the Committee response.'),
        ),
        apikey: v.optional(v.string()),
      }),
    )
    .output(CommitteeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
