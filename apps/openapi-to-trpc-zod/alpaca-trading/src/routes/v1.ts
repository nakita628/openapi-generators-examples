import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateLocateRequestSchema,
  ListLocateQuotesResponseSchema,
  ListLocatesResponseSchema,
  LocateSchema,
  LocateStatusSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Locates: t.procedure
    .input(
      z.object({
        page_token: z
          .string()
          .meta({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] })
          .exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        status: LocateStatusSchema.exactOptional(),
        symbol: z.string().exactOptional(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
      }),
    )
    .output(ListLocatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Locates: t.procedure
    .input(CreateLocateRequestSchema)
    .output(LocateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocatesLocateId: t.procedure
    .input(z.object({ locate_id: z.uuid() }))
    .output(LocateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocatesQuotes: t.procedure
    .input(z.object({ symbols: z.string() }))
    .output(ListLocateQuotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
