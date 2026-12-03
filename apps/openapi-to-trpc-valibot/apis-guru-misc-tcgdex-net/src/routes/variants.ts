import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const variantsRouter = t.router({
  getVariants: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVariantsVariant: t.procedure
    .input(v.object({ variant: v.string() }))
    .output(v.array(CardResumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
