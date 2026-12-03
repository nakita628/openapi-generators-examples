import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectionNameSchema, ListConnectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListConnectionsRouter = t.router({
  postXAmzTargetAppRunnerListConnections: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ConnectionName: v.intersect([
            ConnectionNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
