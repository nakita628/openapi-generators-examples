import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceOutputSchema,
  TagKeySchema,
  TagResourceOutputSchema,
  TagValueSchema,
  UntagResourceOutputSchema,
} from '../components'

export const getTagsWorkloadArn = os
  .route({
    method: 'GET',
    path: '/tags/{WorkloadArn}',
    description:
      '<p>List the tags for a resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')) }))
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsWorkloadArn = os
  .route({
    method: 'POST',
    path: '/tags/{WorkloadArn}',
    description:
      '<p>Adds one or more tags to the specified resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags for the resource.'),
      ),
    }),
  )
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsWorkloadArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{WorkloadArn}#tagKeys',
    description:
      '<p>Deletes specified tags from a resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note> <p>To specify multiple tags, use separate <b>tagKeys</b> parameters, for example:</p> <p> <code>DELETE /tags/WorkloadArn?tagKeys=key1&amp;tagKeys=key2</code> </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  )
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
