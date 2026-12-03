import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListReleaseLabelsOutputSchema, ReleaseLabelFilterSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListReleaseLabelsRouter = t.router({
  postXAmzTargetElasticMapReduceListReleaseLabels: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            ReleaseLabelFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListReleaseLabelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
