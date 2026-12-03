import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema, TagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsTagResourceRouter = t.router({
  postXAmzTargetSSMContactsTagResource: t.procedure
    .input(TagResourceRequestSchema)
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
