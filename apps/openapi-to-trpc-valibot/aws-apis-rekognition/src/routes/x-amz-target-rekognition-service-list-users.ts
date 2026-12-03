import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionIdSchema, ListUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListUsersRouter = t.router({
  postXAmzTargetRekognitionServiceListUsers: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CollectionId: v.intersect([
          CollectionIdSchema,
          v.pipe(v.any(), v.description('The ID of an existing collection.')),
        ]),
      }),
    )
    .output(ListUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
