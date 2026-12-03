import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EndpointgroupsEndpointGroupCreatePayloadSchema,
  EndpointgroupsEndpointGroupResponseSchema,
  PortainerEndpointGroupSchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
} from '../components'

export const getEndpointGroups = os
  .route({
    method: 'GET',
    path: '/endpoint_groups',
    tags: ['endpoint_groups'],
    summary: 'List Environment(Endpoint) groups',
    description:
      'List all environment(endpoint) groups based on the current user authorizations. Will\nreturn all environment(endpoint) groups if using an administrator account otherwise it will\nonly return authorized environment(endpoint) groups.\n**Access policy**: restricted',
    successDescription: 'Environment(Endpoint) group',
  })
  .input(z.object({ size: z.stringbool().exactOptional() }))
  .output(z.array(EndpointgroupsEndpointGroupResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointGroups = os
  .route({
    method: 'POST',
    path: '/endpoint_groups',
    tags: ['endpoint_groups'],
    summary: 'Create an Environment(Endpoint) Group',
    description: 'Create a new environment(endpoint) group.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(EndpointgroupsEndpointGroupCreatePayloadSchema)
  .output(PortainerEndpointGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointGroupsId = os
  .route({
    method: 'GET',
    path: '/endpoint_groups/{id}',
    tags: ['endpoint_groups'],
    summary: 'Inspect an Environment(Endpoint) group',
    description:
      'Retrieve details abont an environment(endpoint) group.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      size: z.stringbool().exactOptional(),
    }),
  )
  .output(EndpointgroupsEndpointGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointGroupsId = os
  .route({
    method: 'PUT',
    path: '/endpoint_groups/{id}',
    tags: ['endpoint_groups'],
    summary: 'Update an environment(endpoint) group',
    description: 'Update an environment(endpoint) group.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      AssociatedEndpoints: z
        .array(z.int())
        .meta({
          description: 'List of environment(endpoint) identifiers that will be part of this group',
          examples: [[1, 3]],
        })
        .exactOptional(),
      Description: z
        .string()
        .meta({ description: 'Environment(Endpoint) group description', examples: ['description'] })
        .exactOptional(),
      Name: z
        .string()
        .meta({
          description: 'Environment(Endpoint) group name',
          examples: ['my-environment-group'],
        })
        .exactOptional(),
      TagIDs: z
        .array(z.int())
        .meta({
          description: 'List of tag identifiers associated to the environment(endpoint) group',
          examples: [[3, 4]],
        })
        .exactOptional(),
      TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
      UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
    }),
  )
  .output(PortainerEndpointGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointGroupsId = os
  .route({
    method: 'DELETE',
    path: '/endpoint_groups/{id}',
    tags: ['endpoint_groups'],
    summary: 'Remove an environment(endpoint) group',
    description: 'Remove an environment(endpoint) group.\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointGroupsIdEndpointsEndpointId = os
  .route({
    method: 'PUT',
    path: '/endpoint_groups/{id}/endpoints/{endpointId}',
    tags: ['endpoint_groups'],
    summary: 'Add an environment(endpoint) to an environment(endpoint) group',
    description:
      'Add an environment(endpoint) to an environment(endpoint) group\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointGroupsIdEndpointsEndpointId = os
  .route({
    method: 'DELETE',
    path: '/endpoint_groups/{id}/endpoints/{endpointId}',
    tags: ['endpoint_groups'],
    summary: 'Removes environment(endpoint) from an environment(endpoint) group',
    description: '**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
