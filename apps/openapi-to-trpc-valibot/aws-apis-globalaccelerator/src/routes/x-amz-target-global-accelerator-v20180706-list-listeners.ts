import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericStringSchema, ListListenersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListListenersRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListListeners: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AcceleratorArn: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
            ),
          ),
        ]),
      }),
    )
    .output(ListListenersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
