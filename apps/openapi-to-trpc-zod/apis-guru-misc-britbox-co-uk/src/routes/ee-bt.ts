import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EeBtEligibilitySchema } from '../components'

const t = initTRPC.create()

export const eeBtRouter = t.router({
  getEeBtEligibility: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(EeBtEligibilitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
