import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchV1Fields: t.procedure
    .input(z.object({ callback: z.string().exactOptional() }))
    .output(z.array(FieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Organic: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        field: z.string().min(1).max(250).default('identifier').exactOptional(),
        size: z.int().min(10).max(10000).default(1000).exactOptional(),
        total_only: z.boolean().default(false).exactOptional(),
        callback: z.string().exactOptional(),
      }),
    )
    .output(OrganicResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Scrape: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        field: z.string().min(1).max(250).default('identifier').exactOptional(),
        sort: z.string().min(5).max(250).exactOptional(),
        size: z.int().min(10).max(10000).default(1000).exactOptional(),
        cursor: z.string().exactOptional(),
        total_only: z.boolean().default(false).exactOptional(),
        callback: z.string().exactOptional(),
      }),
    )
    .output(ScrapeResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
