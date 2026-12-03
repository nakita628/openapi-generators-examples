import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({ description: 'The identifier of the cluster for which to list the steps.' }),
        ),
        StepStates: z
          .intersection(
            StepStateListSchema,
            z
              .any()
              .meta({ description: 'The filter to limit the step list based on certain states.' }),
          )
          .exactOptional(),
        StepIds: z
          .intersection(
            XmlStringListSchema,
            z
              .any()
              .meta({
                description:
                  'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListStepsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
