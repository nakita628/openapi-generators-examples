import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          TransformFilterCriteriaSchema,
          z
            .any()
            .meta({
              description:
                'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
            }),
        )
        .exactOptional(),
      Sort: z
        .intersection(
          TransformSortCriteriaSchema,
          z
            .any()
            .meta({
              description:
                'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
            }),
        )
        .exactOptional(),
      Tags: z
        .intersection(
          TagsMapSchema,
          z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListMLTransformsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
