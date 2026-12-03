import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SeldonMessageListSchema, SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const aggregateRouter = t.router({
  getAggregate: t.procedure
    .input(v.object({ body: SeldonMessageListSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAggregate: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
