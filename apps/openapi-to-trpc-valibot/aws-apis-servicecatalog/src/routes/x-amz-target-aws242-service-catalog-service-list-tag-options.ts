import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagOptionsFiltersSchema, ListTagOptionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListTagOptionsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListTagOptions: t.procedure
    .input(
      v.partial(
        v.object({
          PageSize: v.string(),
          PageToken: v.string(),
          Filters: v.intersect([
            ListTagOptionsFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The search filters. If no search filters are specified, the output includes all TagOptions.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListTagOptionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
