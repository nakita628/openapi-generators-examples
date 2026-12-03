import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchUsersRequestSchema, SearchUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceSearchUsersRouter = t.router({
  postXAmzTargetRekognitionServiceSearchUsers: t.procedure
    .input(Schema.toStandardSchemaV1(SearchUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
