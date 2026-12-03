import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AMLSchema } from '../components'

const t = initTRPC.create()

export const amlRouter = t.router({
  getAml: t.procedure
    .input(
      z.object({
        firstName: z.string(),
        lastName: z.string(),
        dob: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(z.array(AMLSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
