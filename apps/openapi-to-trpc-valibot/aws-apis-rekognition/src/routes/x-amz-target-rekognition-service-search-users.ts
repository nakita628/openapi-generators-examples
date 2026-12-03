import { initTRPC, TRPCError } from '@trpc/server'
import { SearchUsersRequestSchema, SearchUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceSearchUsersRouter = t.router({
  postXAmzTargetRekognitionServiceSearchUsers: t.procedure
    .input(SearchUsersRequestSchema)
    .output(SearchUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
