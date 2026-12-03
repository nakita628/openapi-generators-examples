import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EeBtEligibilitySchema } from '../components'

const t = initTRPC.create()

export const eeBtRouter = t.router({
  getEeBtEligibility: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(EeBtEligibilitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
