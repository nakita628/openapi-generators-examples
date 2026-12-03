import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InferenceSchedulerIdentifierSchema,
  InferenceSchedulerStatusSchema,
  ListInferenceSchedulersResponseSchema,
  ModelNameSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers',
    description:
      'Retrieves a list of all inference schedulers currently available for your account. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InferenceSchedulerNameBeginsWith: v.optional(
        v.intersect([
          InferenceSchedulerIdentifierSchema,
          v.pipe(
            v.any(),
            v.description('The beginning of the name of the inference schedulers to be listed. '),
          ),
        ]),
      ),
      ModelName: v.optional(
        v.intersect([
          ModelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the ML model used by the inference scheduler to be listed. ',
            ),
          ),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          InferenceSchedulerStatusSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the current status of the inference schedulers to list.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListInferenceSchedulersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
