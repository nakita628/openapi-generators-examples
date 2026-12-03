import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(EdgegroupsDecoratedEdgeGroupSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Dynamic: z.boolean().exactOptional(),
      Endpoints: z.array(z.int()).exactOptional(),
      Name: z.string().exactOptional(),
      PartialMatch: z.boolean().exactOptional(),
      TagIDs: z.array(z.int()).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
