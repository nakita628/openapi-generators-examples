import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListResourcesForTagOptionOutputSchema,
  ResourceTypeSchema,
  TagOptionIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOption: t.procedure
    .input(
      v.object({
        PageSize: v.optional(v.string()),
        PageToken: v.optional(v.string()),
        TagOptionId: v.intersect([
          TagOptionIdSchema,
          v.pipe(v.any(), v.description('The TagOption identifier.')),
        ]),
        ResourceType: v.optional(
          v.intersect([
            ResourceTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListResourcesForTagOptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
