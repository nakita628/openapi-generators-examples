import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericStringSchema, ListCustomRoutingListenersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListeners: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AcceleratorArn: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the accelerator to list listeners for.',
            ),
          ),
        ]),
      }),
    )
    .output(ListCustomRoutingListenersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
