import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const DecodeStringRouter = t.router({
  postDecodeString: t.procedure
    .input(
      z
        .object({
          source: z.string().meta({ description: 'Encoded string variable or text value' }),
        })
        .meta({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
    )
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
