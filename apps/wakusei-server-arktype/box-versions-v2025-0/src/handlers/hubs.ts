import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'query?': type('string'),
      'scope?': type('string'),
      'sort?': type('string'),
      'direction?': type("'ASC' | 'DESC'"),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
  .input(type({ hub_id: type('string') }))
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
    type({
      hub_id: type('string'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        ),
      'description?': type('string').describe('Description of the Box Hub.'),
      'is_ai_enabled?': type('boolean').describe(
        'Indicates if AI features are enabled for the Box Hub.',
      ),
      'is_collaboration_restricted_to_enterprise?': type('boolean').describe(
        'Indicates if collaboration is restricted to the enterprise.',
      ),
      'can_non_owners_invite?': type('boolean').describe(
        'Indicates if non-owners can invite others to the Box Hub.',
      ),
      'can_shared_link_be_created?': type('boolean').describe(
        'Indicates if a shared link can be created for the Box Hub.',
      ),
      'can_public_shared_link_be_created?': type('boolean').describe(
        'Indicates if a public shared link can be created for the Box Hub.',
      ),
      'copy_hub_access?': type("'all' | 'company' | 'none'").describe(
        'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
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
  .input(type({ hub_id: type('string') }))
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
    type({
      hub_id: type('string'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        ),
      'description?': type('string').describe('Description of the Box Hub.'),
      'include_items?': type('boolean').describe(
        'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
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
    type({
      hub_id: type('string'),
      'operations?': type(HubItemOperationSchema)
        .array()
        .describe('List of operations to perform on Box Hub items.'),
    }),
  )
  .output(HubItemsManageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
