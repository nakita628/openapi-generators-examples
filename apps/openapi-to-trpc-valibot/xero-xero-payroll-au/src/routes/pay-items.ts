import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PayItemSchema, PayItemsSchema } from '../components'

const t = initTRPC.create()

export const PayItemsRouter = t.router({
  getPayItems: t.procedure
    .input(
      v.partial(
        v.object({ where: v.string(), order: v.string(), page: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(PayItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayItems: t.procedure
    .input(PayItemSchema)
    .output(PayItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
