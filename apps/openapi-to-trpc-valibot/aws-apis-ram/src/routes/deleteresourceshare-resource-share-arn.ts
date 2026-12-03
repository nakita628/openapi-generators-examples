import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteResourceShareResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteresourceshareResourceShareArnRouter = t.router({
  deleteDeleteresourceshareResourceShareArn: t.procedure
    .input(v.object({ resourceShareArn: v.string(), clientToken: v.optional(v.string()) }))
    .output(DeleteResourceShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
