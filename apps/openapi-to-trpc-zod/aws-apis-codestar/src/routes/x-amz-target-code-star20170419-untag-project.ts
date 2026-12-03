import { initTRPC, TRPCError } from '@trpc/server'
import { UntagProjectRequestSchema, UntagProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419UntagProjectRouter = t.router({
  postXAmzTargetCodeStar20170419UntagProject: t.procedure
    .input(UntagProjectRequestSchema)
    .output(UntagProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
