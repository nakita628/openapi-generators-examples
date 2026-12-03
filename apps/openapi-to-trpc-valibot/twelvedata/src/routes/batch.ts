import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Advanced200ResponseSchema, AdvancedRequestValueSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(v.record(v.string(), AdvancedRequestValueSchema))
    .output(Advanced200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
