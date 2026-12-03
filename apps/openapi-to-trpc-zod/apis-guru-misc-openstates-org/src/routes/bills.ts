import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BillIncludeSchema, BillListSchema, BillSchema, BillSortOptionSchema } from '../components'

const t = initTRPC.create()

export const billsRouter = t.router({
  getBills: t.procedure
    .input(
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        session: z.string().meta({ description: 'Filter by session identifier.' }).exactOptional(),
        chamber: z
          .string()
          .meta({ description: 'Filter by chamber of origination.' })
          .exactOptional(),
        identifier: z
          .array(z.string())
          .default([])
          .meta({ description: 'Filter to only include bills with this identifier.' })
          .exactOptional(),
        classification: z
          .string()
          .meta({ description: 'Filter by classification, e.g. bill or resolution' })
          .exactOptional(),
        subject: z
          .array(z.string())
          .default([])
          .meta({ description: 'Filter by one or more subjects.' })
          .exactOptional(),
        updated_since: z
          .string()
          .meta({ description: 'Filter to only include bills with updates since a given date.' })
          .exactOptional(),
        created_since: z
          .string()
          .meta({ description: 'Filter to only include bills created since a given date.' })
          .exactOptional(),
        action_since: z
          .string()
          .meta({ description: 'Filter to only include bills with an action since a given date.' })
          .exactOptional(),
        sort: BillSortOptionSchema.default('updated_desc')
          .meta({ description: 'Desired sort order for bill results.' })
          .exactOptional(),
        sponsor: z
          .string()
          .meta({
            description: 'Filter to only include bills sponsored by a given name or person ID.',
          })
          .exactOptional(),
        sponsor_classification: z
          .string()
          .meta({
            description:
              'Filter matched sponsors to only include particular types of sponsorships.',
          })
          .exactOptional(),
        q: z.string().meta({ description: 'Filter by full text search term.' }).exactOptional(),
        include: z
          .array(BillIncludeSchema)
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(10).exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(BillListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillsOcdBillOpenstatesBillId: t.procedure
    .input(
      z.object({
        openstates_bill_id: z.string(),
        include: z.array(BillIncludeSchema).default([]).exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillsJurisdictionSessionBillId: t.procedure
    .input(
      z.object({
        jurisdiction: z.string(),
        session: z.string(),
        bill_id: z.string(),
        include: z.array(BillIncludeSchema).default([]).exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
