import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClusterIdSchema,
  ListStepsOutputSchema,
  StepStateListSchema,
  XmlStringListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStepsRouter = t.router({
  postXAmzTargetElasticMapReduceListSteps: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        ClusterId: v.intersect([
          ClusterIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the cluster for which to list the steps.'),
          ),
        ]),
        StepStates: v.optional(
          v.intersect([
            StepStateListSchema,
            v.pipe(
              v.any(),
              v.description('The filter to limit the step list based on certain states.'),
            ),
          ]),
        ),
        StepIds: v.optional(
          v.intersect([
            XmlStringListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListStepsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
