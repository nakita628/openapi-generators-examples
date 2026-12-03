import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const URLDecodeRouter = t.router({
  postURLDecode: t.procedure
    .input(
      z
        .object({
          source: z.string().meta({ description: 'Encoded string variable or text value' }),
        })
        .meta({ examples: [{ source: 'The%20brown%20cow' }] }),
    )
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
