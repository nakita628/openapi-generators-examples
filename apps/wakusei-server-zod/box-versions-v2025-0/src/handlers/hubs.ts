import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string().exactOptional(),
      scope: z.string().default('all').exactOptional(),
      sort: z.string().default('relevance').exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
  .input(z.object({ hub_id: z.string() }))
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
    z.object({
      hub_id: z.string(),
      title: z
        .string()
        .max(50)
        .meta({
          description:
            'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
          examples: ['Hub Title'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'Description of the Box Hub.',
          examples: ['This is a description of the Box Hub.'],
        })
        .exactOptional(),
      is_ai_enabled: z
        .boolean()
        .meta({
          description: 'Indicates if AI features are enabled for the Box Hub.',
          examples: [true],
        })
        .exactOptional(),
      is_collaboration_restricted_to_enterprise: z
        .boolean()
        .meta({
          description: 'Indicates if collaboration is restricted to the enterprise.',
          examples: [true],
        })
        .exactOptional(),
      can_non_owners_invite: z
        .boolean()
        .meta({
          description: 'Indicates if non-owners can invite others to the Box Hub.',
          examples: [true],
        })
        .exactOptional(),
      can_shared_link_be_created: z
        .boolean()
        .meta({
          description: 'Indicates if a shared link can be created for the Box Hub.',
          examples: [true],
        })
        .exactOptional(),
      can_public_shared_link_be_created: z
        .boolean()
        .meta({
          description: 'Indicates if a public shared link can be created for the Box Hub.',
          examples: [true],
        })
        .exactOptional(),
      copy_hub_access: z
        .enum(['all', 'company', 'none'])
        .meta({
          description:
            'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
          examples: ['company'],
        })
        .exactOptional(),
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
  .input(z.object({ hub_id: z.string() }))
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
    z.object({
      hub_id: z.string(),
      title: z
        .string()
        .max(50)
        .meta({
          description:
            'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
          examples: ['Hub Title'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'Description of the Box Hub.',
          examples: ['This is a description of the Box Hub.'],
        })
        .exactOptional(),
      include_items: z
        .boolean()
        .meta({
          description:
            'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
          examples: [true],
        })
        .exactOptional(),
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
    z.object({
      hub_id: z.string(),
      operations: z
        .array(HubItemOperationSchema)
        .meta({ description: 'List of operations to perform on Box Hub items.' })
        .exactOptional(),
    }),
  )
  .output(HubItemsManageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
