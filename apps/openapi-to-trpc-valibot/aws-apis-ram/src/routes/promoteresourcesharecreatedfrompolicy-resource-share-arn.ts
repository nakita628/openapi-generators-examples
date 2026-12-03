import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PromoteResourceShareCreatedFromPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const promoteresourcesharecreatedfrompolicyResourceShareArnRouter = t.router({
  postPromoteresourcesharecreatedfrompolicyResourceShareArn: t.procedure
    .input(v.object({ resourceShareArn: v.string() }))
    .output(PromoteResourceShareCreatedFromPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
