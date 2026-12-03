import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NiResponseJsonStandardSchema } from '../components'

const t = initTRPC.create()

export const standardRouter = t.router({
  getStandardFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        cnam: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.xor([NiResponseJsonStandardSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
