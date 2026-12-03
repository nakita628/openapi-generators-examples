import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'size?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(EndpointgroupsEndpointGroupResponseSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AssociatedEndpoints?': type('number.integer[]').describe(
        'List of environment(endpoint) identifiers that will be part of this group',
      ),
      'Description?': type('string').describe('Environment(Endpoint) group description'),
      'Name?': type('string').describe('Environment(Endpoint) group name'),
      'TagIDs?': type('number.integer[]').describe(
        'List of tag identifiers associated to the environment(endpoint) group',
      ),
      'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
      'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
