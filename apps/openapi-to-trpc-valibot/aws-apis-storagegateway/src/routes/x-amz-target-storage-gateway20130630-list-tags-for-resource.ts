import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceOutputSchema, ResourceARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTagsForResourceRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTagsForResource: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
            ),
          ),
        ]),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
