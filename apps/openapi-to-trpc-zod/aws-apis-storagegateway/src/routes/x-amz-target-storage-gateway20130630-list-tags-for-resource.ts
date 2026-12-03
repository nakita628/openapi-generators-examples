import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceOutputSchema, ResourceARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTagsForResourceRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTagsForResource: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ResourceARN: z.intersection(
          ResourceARNSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
