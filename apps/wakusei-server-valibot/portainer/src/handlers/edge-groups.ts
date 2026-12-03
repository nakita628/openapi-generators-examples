import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(EdgegroupsDecoratedEdgeGroupSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Dynamic: v.optional(v.boolean()),
      Endpoints: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      Name: v.optional(v.string()),
      PartialMatch: v.optional(v.boolean()),
      TagIDs: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
