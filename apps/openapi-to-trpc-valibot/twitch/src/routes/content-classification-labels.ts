import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetContentClassificationLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const contentClassificationLabelsRouter = t.router({
  getContentClassificationLabels: t.procedure
    .input(v.partial(v.object({ locale: v.string() })))
    .output(GetContentClassificationLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
