import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  PortainerEdgeGroupSchema,
} from '../components'

export const getEdgeGroups = os
  .route({
    method: 'GET',
    path: '/edge_groups',
    tags: ['edge_groups'],
    summary: 'list EdgeGroups',
    description: '**Access policy**: administrator',
    successDescription: 'EdgeGroups',
  })
  .output(type(EdgegroupsDecoratedEdgeGroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeGroups = os
  .route({
    method: 'POST',
    path: '/edge_groups',
    tags: ['edge_groups'],
    summary: 'Create an EdgeGroup',
    description: '**Access policy**: administrator',
  })
  .input(EdgegroupsEdgeGroupCreatePayloadSchema)
  .output(PortainerEdgeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeGroupsId = os
  .route({
    method: 'GET',
    path: '/edge_groups/{id}',
    tags: ['edge_groups'],
    summary: 'Inspects an EdgeGroup',
    description: '**Access policy**: administrator',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PortainerEdgeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEdgeGroupsId = os
  .route({
    method: 'PUT',
    path: '/edge_groups/{id}',
    tags: ['edge_groups'],
    summary: 'Updates an EdgeGroup',
    description: '**Access policy**: administrator',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Dynamic?': type('boolean'),
      'Endpoints?': type('number.integer[]'),
      'Name?': type('string'),
      'PartialMatch?': type('boolean'),
      'TagIDs?': type('number.integer[]'),
    }),
  )
  .output(PortainerEdgeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEdgeGroupsId = os
  .route({
    method: 'DELETE',
    path: '/edge_groups/{id}',
    tags: ['edge_groups'],
    summary: 'Deletes an EdgeGroup',
    description: '**Access policy**: administrator',
    successStatus: 204,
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
