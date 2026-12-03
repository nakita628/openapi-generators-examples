import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DatasetNameSchema,
  ListModelsResponseSchema,
  ModelNameSchema,
  ModelStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListModelsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListModels: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Status: v.intersect([
            ModelStatusSchema,
            v.pipe(v.any(), v.description('The status of the ML model. ')),
          ]),
          ModelNameBeginsWith: v.intersect([
            ModelNameSchema,
            v.pipe(
              v.any(),
              v.description('The beginning of the name of the ML models being listed. '),
            ),
          ]),
          DatasetNameBeginsWith: v.intersect([
            DatasetNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The beginning of the name of the dataset of the ML models to be listed. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
