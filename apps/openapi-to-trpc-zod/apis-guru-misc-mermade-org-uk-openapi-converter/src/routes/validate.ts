import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ValidationResultSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidate: t.procedure
    .input(z.object({ url: z.url() }))
    .output(ValidationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postValidate: t.procedure.output(ValidationResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
