import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901TagResourceRouter = t.router({
  postXAmzTargetMediaStore20170901TagResource: t.procedure
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
