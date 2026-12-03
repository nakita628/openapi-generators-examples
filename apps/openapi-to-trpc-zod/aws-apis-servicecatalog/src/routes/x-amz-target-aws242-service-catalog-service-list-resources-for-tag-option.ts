import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListResourcesForTagOptionOutputSchema,
  ResourceTypeSchema,
  TagOptionIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOption: t.procedure
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        TagOptionId: z.intersection(
          TagOptionIdSchema,
          z.any().meta({ description: 'The TagOption identifier.' }),
        ),
        ResourceType: z
          .intersection(
            ResourceTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResourcesForTagOptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
