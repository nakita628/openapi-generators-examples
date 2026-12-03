import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Advanced200ResponseSchema, AdvancedRequestValueSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(z.record(z.string(), AdvancedRequestValueSchema))
    .output(Advanced200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
