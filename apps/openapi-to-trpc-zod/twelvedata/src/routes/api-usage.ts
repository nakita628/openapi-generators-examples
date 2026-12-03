import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetApiUsage200ResponseSchema } from '../components'

const t = initTRPC.create()

export const apiUsageRouter = t.router({
  getApiUsage: t.procedure
    .input(
      z.object({
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(GetApiUsage200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
