import { initTRPC, TRPCError } from '@trpc/server'
import { SearchUsersByImageRequestSchema, SearchUsersByImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceSearchUsersByImageRouter = t.router({
  postXAmzTargetRekognitionServiceSearchUsersByImage: t.procedure
    .input(SearchUsersByImageRequestSchema)
    .output(SearchUsersByImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
