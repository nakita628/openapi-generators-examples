import { os } from '@orpc/server'
import * as v from 'valibot'
import { AWSRegionNameSchema, ActionOwnerSchema, ListActionTypesOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListActionTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
    description: 'Gets a summary of all CodePipeline action types associated with your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      actionOwnerFilter: v.optional(
        v.intersect([
          ActionOwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the list of action types to those created by a specified entity.',
            ),
          ),
        ]),
      ),
      regionFilter: v.optional(
        v.intersect([
          AWSRegionNameSchema,
          v.pipe(v.any(), v.description('The Region to filter on for the list of action types.')),
        ]),
      ),
    }),
  )
  .output(ListActionTypesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
