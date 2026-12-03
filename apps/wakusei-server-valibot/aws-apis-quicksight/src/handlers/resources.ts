import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getResourcesResourceArnTags = os
  .route({
    method: 'GET',
    path: '/resources/{ResourceArn}/tags',
    description: 'Lists the tags assigned to a resource.',
    successDescription: 'Success',
  })
  .input(v.object({ ResourceArn: v.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResourcesResourceArnTags = os
  .route({
    method: 'POST',
    path: '/resources/{ResourceArn}/tags',
    description:
      "<p>Assigns one or more tags (key-value pairs) to the specified Amazon QuickSight resource. </p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values. You can use the <code>TagResource</code> operation with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a resource. Amazon QuickSight supports tagging on data set, data source, dashboard, and template. </p> <p>Tagging for Amazon QuickSight works in a similar way to tagging for other Amazon Web Services services, except for the following:</p> <ul> <li> <p>You can't use tags to track costs for Amazon QuickSight. This isn't possible because you can't tag the resources that Amazon QuickSight costs are based on, for example Amazon QuickSight storage capacity (SPICE), number of users, type of users, and usage metrics.</p> </li> <li> <p>Amazon QuickSight doesn't currently support the tag editor for Resource Groups.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.string(),
      Tags: v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
        v.description(
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
        ),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteResourcesResourceArnTagsKeys = os
  .route({
    method: 'DELETE',
    path: '/resources/{ResourceArn}/tags#keys',
    description: 'Removes a tag or tags from a resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.string(),
      keys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(1),
        v.maxLength(200),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
