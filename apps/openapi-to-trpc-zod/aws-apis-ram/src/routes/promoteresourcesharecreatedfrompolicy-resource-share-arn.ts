import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PromoteResourceShareCreatedFromPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const promoteresourcesharecreatedfrompolicyResourceShareArnRouter = t.router({
  postPromoteresourcesharecreatedfrompolicyResourceShareArn: t.procedure
    .input(z.object({ resourceShareArn: z.string() }))
    .output(PromoteResourceShareCreatedFromPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
