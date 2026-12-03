import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(EndpointgroupsEndpointGroupResponseSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      AssociatedEndpoints: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'List of environment(endpoint) identifiers that will be part of this group',
          ),
          v.metadata({ examples: [[1, 3]] }),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.string(),
          v.description('Environment(Endpoint) group description'),
          v.metadata({ examples: ['description'] }),
        ),
      ),
      Name: v.optional(
        v.pipe(
          v.string(),
          v.description('Environment(Endpoint) group name'),
          v.metadata({ examples: ['my-environment-group'] }),
        ),
      ),
      TagIDs: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of tag identifiers associated to the environment(endpoint) group'),
          v.metadata({ examples: [[3, 4]] }),
        ),
      ),
      TeamAccessPolicies: v.optional(PortainerTeamAccessPoliciesSchema),
      UserAccessPolicies: v.optional(PortainerUserAccessPoliciesSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
