import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ValidationResultSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidate: t.procedure
    .input(v.object({ url: v.pipe(v.string(), v.url()) }))
    .output(ValidationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postValidate: t.procedure.output(ValidationResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
