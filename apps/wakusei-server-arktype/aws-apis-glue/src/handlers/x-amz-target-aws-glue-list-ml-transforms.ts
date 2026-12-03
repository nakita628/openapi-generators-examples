import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListMLTransformsResponseSchema,
  TagsMapSchema,
  TransformFilterCriteriaSchema,
  TransformSortCriteriaSchema,
} from '../components'

export const postXAmzTargetAWSGlueListMLTransforms = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListMLTransforms',
    description:
      ' Retrieves a sortable, filterable list of existing Glue machine learning transforms in this Amazon Web Services account, or the resources with the specified tag. This operation takes the optional <code>Tags</code> field, which you can use as a filter of the responses so that tagged resources can be retrieved as a group. If you choose to use tag filtering, only resources with the tags are retrieved. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(TransformFilterCriteriaSchema).and(
        type('unknown').describe(
          'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
        ),
      ),
      'Sort?': type(TransformSortCriteriaSchema).and(
        type('unknown').describe(
          'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
        ),
      ),
      'Tags?': type(TagsMapSchema).and(
        type('unknown').describe('Specifies to return only these tagged resources.'),
      ),
    }),
  )
  .output(ListMLTransformsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
