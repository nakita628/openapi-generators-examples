import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListUsersResponseSchema, ServerIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListUsersRouter = t.router({
  postXAmzTargetTransferServiceListUsers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerId: z.intersection(
          ServerIdSchema,
          z
            .any()
            .meta({
              description:
                'A system-assigned unique identifier for a server that has users assigned to it.',
            }),
        ),
      }),
    )
    .output(ListUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
