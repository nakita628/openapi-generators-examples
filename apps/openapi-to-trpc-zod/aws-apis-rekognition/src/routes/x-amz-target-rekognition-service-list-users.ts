import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionIdSchema, ListUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListUsersRouter = t.router({
  postXAmzTargetRekognitionServiceListUsers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CollectionId: z.intersection(
          CollectionIdSchema,
          z.any().meta({ description: 'The ID of an existing collection.' }),
        ),
      }),
    )
    .output(ListUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
