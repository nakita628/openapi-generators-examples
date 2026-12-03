import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  HubCreateRequestSchema,
  HubItemOperationSchema,
  HubItemsManageResponseSchema,
  HubSchema,
  HubsSchema,
} from '../components'

export const getHubs = os
  .route({
    method: 'GET',
    path: '/hubs',
    tags: ['Box Hubs'],
    summary: 'List all Box Hubs',
    description: 'Retrieves all Box Hubs for requesting user.',
    successDescription: 'Returns all Box Hubs for the given user or enterprise.',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      scope: v.optional(v.optional(v.string(), 'all')),
      sort: v.optional(v.optional(v.string(), 'relevance')),
      direction: v.optional(v.picklist(['ASC', 'DESC'])),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(HubsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubs = os
  .route({
    method: 'POST',
    path: '/hubs',
    tags: ['Box Hubs'],
    summary: 'Create Box Hub',
    description: 'Creates a new Box Hub.',
    successStatus: 201,
    successDescription: 'Returns a new Hub object.',
  })
  .input(HubCreateRequestSchema)
  .output(HubSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubsHubId = os
  .route({
    method: 'GET',
    path: '/hubs/{hub_id}',
    tags: ['Box Hubs'],
    summary: 'Get Box Hub information by ID',
    description: 'Retrieves details for a Box Hub by its ID.',
    successDescription: 'Returns a hub object.',
  })
  .input(v.object({ hub_id: v.string() }))
  .output(HubSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putHubsHubId = os
  .route({
    method: 'PUT',
    path: '/hubs/{hub_id}',
    tags: ['Box Hubs'],
    summary: 'Update Box Hub information by ID',
    description:
      'Updates a Box Hub. Can be used to change title, description, or Box Hub settings.',
    successDescription: 'Returns a Hub object.',
  })
  .input(
    v.object({
      hub_id: v.string(),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
          ),
          v.metadata({ examples: ['Hub Title'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the Box Hub.'),
          v.metadata({ examples: ['This is a description of the Box Hub.'] }),
        ),
      ),
      is_ai_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if AI features are enabled for the Box Hub.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_collaboration_restricted_to_enterprise: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if collaboration is restricted to the enterprise.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      can_non_owners_invite: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if non-owners can invite others to the Box Hub.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      can_shared_link_be_created: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if a shared link can be created for the Box Hub.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      can_public_shared_link_be_created: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if a public shared link can be created for the Box Hub.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      copy_hub_access: v.optional(
        v.pipe(
          v.picklist(['all', 'company', 'none']),
          v.description(
            'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
          ),
          v.metadata({ examples: ['company'] }),
        ),
      ),
    }),
  )
  .output(HubSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHubsHubId = os
  .route({
    method: 'DELETE',
    path: '/hubs/{hub_id}',
    tags: ['Box Hubs'],
    summary: 'Delete Box Hub',
    description: 'Deletes a single Box Hub.',
    successStatus: 204,
    successDescription: 'A blank response is returned if the hub was\nsuccessfully deleted.',
  })
  .input(v.object({ hub_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubsHubIdCopy = os
  .route({
    method: 'POST',
    path: '/hubs/{hub_id}/copy',
    tags: ['Box Hubs'],
    summary: 'Copy Box Hub',
    description: 'Creates a copy of a Box Hub.\n\nThe original Box Hub will not be modified.',
    successStatus: 201,
    successDescription: 'Returns a new Hub object.',
  })
  .input(
    v.object({
      hub_id: v.string(),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
          ),
          v.metadata({ examples: ['Hub Title'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the Box Hub.'),
          v.metadata({ examples: ['This is a description of the Box Hub.'] }),
        ),
      ),
      include_items: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(HubSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubsHubIdManageItems = os
  .route({
    method: 'POST',
    path: '/hubs/{hub_id}/manage_items',
    tags: ['Box Hub Items'],
    summary: 'Manage Box Hub items',
    description: 'Adds and/or removes Box Hub items from a Box Hub.',
    successStatus: 207,
    successDescription: 'Retrieves the status of all the operations.',
  })
  .input(
    v.object({
      hub_id: v.string(),
      operations: v.optional(
        v.pipe(
          v.array(HubItemOperationSchema),
          v.description('List of operations to perform on Box Hub items.'),
        ),
      ),
    }),
  )
  .output(HubItemsManageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
