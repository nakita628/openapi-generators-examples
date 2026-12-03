import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ShuttleAgentCredentialsSchema,
  ShuttleSystemCreateRequestSchema,
  ShuttleSystemSchema,
  ShuttleSystemsSchema,
} from '../components'

export const getShuttleSystems = os
  .route({
    method: 'GET',
    path: '/shuttle_systems',
    tags: ['Shuttle'],
    summary: 'List shuttle systems',
    description:
      'Returns a paginated list of shuttle systems accessible to the\nauthenticated user.',
    successDescription: 'Returns a paginated list of shuttle systems.',
  })
  .input(
    v.object({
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
  .output(ShuttleSystemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleSystems = os
  .route({
    method: 'POST',
    path: '/shuttle_systems',
    tags: ['Shuttle'],
    summary: 'Create shuttle system',
    description:
      'Creates a new shuttle system. Only Windows agent systems can be created\nthrough the public API; other system types must be configured through the\nShuttle application.',
    successStatus: 201,
    successDescription: 'Returns the newly created shuttle system.',
  })
  .input(ShuttleSystemCreateRequestSchema)
  .output(ShuttleSystemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShuttleSystemsShuttleSystemId = os
  .route({
    method: 'GET',
    path: '/shuttle_systems/{shuttle_system_id}',
    tags: ['Shuttle'],
    summary: 'Get shuttle system by ID',
    description:
      'Returns details for a single shuttle system identified by its ID,\nincluding its type and connection state.',
    successDescription: 'Returns the shuttle system.',
  })
  .input(v.object({ shuttle_system_id: v.string() }))
  .output(ShuttleSystemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShuttleSystemsShuttleSystemId = os
  .route({
    method: 'PUT',
    path: '/shuttle_systems/{shuttle_system_id}',
    tags: ['Shuttle'],
    summary: 'Update shuttle system',
    description:
      'Updates the mutable properties of an existing shuttle system identified by\nits ID. Only the fields supplied in the request body are changed.',
    successDescription: 'Returns the updated shuttle system.',
  })
  .input(
    v.object({
      shuttle_system_id: v.string(),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The updated display name for the shuttle system.'),
          v.metadata({ examples: ['NYC File Server (Primary)'] }),
        ),
      ),
    }),
  )
  .output(ShuttleSystemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShuttleSystemsShuttleSystemId = os
  .route({
    method: 'DELETE',
    path: '/shuttle_systems/{shuttle_system_id}',
    tags: ['Shuttle'],
    summary: 'Delete shuttle system',
    description:
      'Permanently deletes the shuttle system identified by its ID. This does not\naffect content that has already been migrated.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the shuttle system was successfully\ndeleted.',
  })
  .input(v.object({ shuttle_system_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleSystemsShuttleSystemIdIssueRegistrationToken = os
  .route({
    method: 'POST',
    path: '/shuttle_systems/{shuttle_system_id}/issue_registration_token',
    tags: ['Shuttle'],
    summary: 'Issue registration token for Windows system',
    description:
      'Issues a new installation token for the Windows shuttle system identified\nby its ID. Paste the returned token into the Windows agent installer to\nregister the agent with this system.',
    successDescription: 'Returns the agent installation credentials for the Windows system.',
  })
  .input(v.object({ shuttle_system_id: v.string() }))
  .output(ShuttleAgentCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
