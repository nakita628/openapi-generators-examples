import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const imageWatermarkRouter = t.router({
  postImageWatermark: t.procedure.output(v.optional(v.file(), '')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
