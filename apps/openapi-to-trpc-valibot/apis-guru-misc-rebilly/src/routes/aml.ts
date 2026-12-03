import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AMLSchema } from '../components'

const t = initTRPC.create()

export const amlRouter = t.router({
  getAml: t.procedure
    .input(
      v.object({
        firstName: v.string(),
        lastName: v.string(),
        dob: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(v.array(AMLSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
