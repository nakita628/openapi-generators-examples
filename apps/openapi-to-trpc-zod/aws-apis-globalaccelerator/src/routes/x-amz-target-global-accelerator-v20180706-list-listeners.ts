import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericStringSchema, ListListenersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListListenersRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListListeners: t.procedure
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
                'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
            }),
        ),
      }),
    )
    .output(ListListenersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
