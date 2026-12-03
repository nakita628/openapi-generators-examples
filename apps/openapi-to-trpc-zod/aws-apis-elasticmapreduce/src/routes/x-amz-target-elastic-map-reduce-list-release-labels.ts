import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListReleaseLabelsOutputSchema, ReleaseLabelFilterSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListReleaseLabelsRouter = t.router({
  postXAmzTargetElasticMapReduceListReleaseLabels: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ReleaseLabelFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReleaseLabelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
