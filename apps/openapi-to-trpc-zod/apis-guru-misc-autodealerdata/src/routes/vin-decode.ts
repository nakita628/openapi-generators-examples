import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const vinDecodeRouter = t.router({
  getVinDecode: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        vin: z.string(),
        passEmpty: z.boolean().default(false).exactOptional(),
        includeRecall: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
