import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CountrySchema, InboundNumbersSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountNumbers: t.procedure
    .input(
      z.object({
        application_id: z.string().exactOptional(),
        has_application: z.boolean().exactOptional(),
        country: CountrySchema.exactOptional(),
        pattern: z.string().exactOptional(),
        search_pattern: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(0)
          .exactOptional(),
        size: z.int().max(100).default(10).exactOptional(),
        index: z.int().default(1).exactOptional(),
      }),
    )
    .output(InboundNumbersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
