import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTapePoolsOutputSchema, PoolARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTapePoolsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTapePools: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          Marker: v.string(),
          PoolARNs: v.intersect([
            PoolARNsSchema,
            v.pipe(
              v.any(),
              v.description(
                "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListTapePoolsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
