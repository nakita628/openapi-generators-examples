import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericStringSchema, ListCustomRoutingListenersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListeners: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AcceleratorArn: z.intersection(
          GenericStringSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the accelerator to list listeners for.',
            }),
        ),
      }),
    )
    .output(ListCustomRoutingListenersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
