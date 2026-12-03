import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NiResponseJsonBasicSchema } from '../components'

const t = initTRPC.create()

export const basicRouter = t.router({
  getBasicFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
      }),
    )
    .output(NiResponseJsonBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
