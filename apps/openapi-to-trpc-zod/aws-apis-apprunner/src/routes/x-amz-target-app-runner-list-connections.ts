import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectionNameSchema, ListConnectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListConnectionsRouter = t.router({
  postXAmzTargetAppRunnerListConnections: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConnectionName: z
          .intersection(
            ConnectionNameSchema,
            z
              .any()
              .meta({
                description:
                  "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
