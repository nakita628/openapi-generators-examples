import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTapePoolsOutputSchema, PoolARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTapePoolsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTapePools: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        PoolARNs: z
          .intersection(
            PoolARNsSchema,
            z
              .any()
              .meta({
                description:
                  "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTapePoolsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
