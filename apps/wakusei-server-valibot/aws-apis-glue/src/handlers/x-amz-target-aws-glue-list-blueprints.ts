import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListBlueprintsResponseSchema, TagsMapSchema } from '../components'

export const postXAmzTargetAWSGlueListBlueprints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListBlueprints',
    description: 'Lists all the blueprint names in an account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(
            v.any(),
            v.description('Filters the list by an Amazon Web Services resource tag.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListBlueprintsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
