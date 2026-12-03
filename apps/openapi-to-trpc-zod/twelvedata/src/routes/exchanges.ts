import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetExchanges200ResponseSchema, TypeEnumSchema } from '../components'

const t = initTRPC.create()

export const exchangesRouter = t.router({
  getExchanges: t.procedure
    .input(
      z.object({
        type: TypeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        show_plan: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetExchanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
