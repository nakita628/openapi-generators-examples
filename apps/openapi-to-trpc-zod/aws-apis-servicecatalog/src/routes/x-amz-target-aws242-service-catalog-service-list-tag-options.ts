import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagOptionsFiltersSchema, ListTagOptionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListTagOptionsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListTagOptions: t.procedure
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ListTagOptionsFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'The search filters. If no search filters are specified, the output includes all TagOptions.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTagOptionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
