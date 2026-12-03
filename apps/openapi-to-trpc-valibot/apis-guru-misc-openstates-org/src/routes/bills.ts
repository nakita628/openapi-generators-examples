import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BillIncludeSchema, BillListSchema, BillSchema, BillSortOptionSchema } from '../components'

const t = initTRPC.create()

export const billsRouter = t.router({
  getBills: t.procedure
    .input(
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        session: v.optional(v.pipe(v.string(), v.description('Filter by session identifier.'))),
        chamber: v.optional(v.pipe(v.string(), v.description('Filter by chamber of origination.'))),
        identifier: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Filter to only include bills with this identifier.'),
        ),
        classification: v.optional(
          v.pipe(v.string(), v.description('Filter by classification, e.g. bill or resolution')),
        ),
        subject: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Filter by one or more subjects.'),
        ),
        updated_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills with updates since a given date.'),
          ),
        ),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills created since a given date.'),
          ),
        ),
        action_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills with an action since a given date.'),
          ),
        ),
        sort: v.pipe(
          v.optional(BillSortOptionSchema, 'updated_desc'),
          v.description('Desired sort order for bill results.'),
        ),
        sponsor: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills sponsored by a given name or person ID.'),
          ),
        ),
        sponsor_classification: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter matched sponsors to only include particular types of sponsorships.',
            ),
          ),
        ),
        q: v.optional(v.pipe(v.string(), v.description('Filter by full text search term.'))),
        include: v.pipe(
          v.optional(v.array(BillIncludeSchema), []),
          v.description('Additional information to include in response.'),
        ),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 10),
        apikey: v.optional(v.string()),
      }),
    )
    .output(BillListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillsOcdBillOpenstatesBillId: t.procedure
    .input(
      v.object({
        openstates_bill_id: v.string(),
        include: v.optional(v.array(BillIncludeSchema), []),
        apikey: v.optional(v.string()),
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillsJurisdictionSessionBillId: t.procedure
    .input(
      v.object({
        jurisdiction: v.string(),
        session: v.string(),
        bill_id: v.string(),
        include: v.optional(v.array(BillIncludeSchema), []),
        apikey: v.optional(v.string()),
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
