import { os } from '@orpc/server'
import * as z from 'zod'
import { ProviderResourcePaginatedResponseSchema, ProviderResourceSchema } from '../components'

export const getProviderProviderResourceName = os
  .route({
    method: 'GET',
    path: '/provider/{provider}/{resourceName}',
    tags: ['Provider Resources'],
    summary: 'List Provider Resources',
    successDescription: 'List of provider resources',
  })
  .input(
    z.object({
      provider: z.enum(['cartesia', '11labs']),
      resourceName: z.literal('pronunciation-dictionary'),
      id: z.string().exactOptional(),
      resourceId: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(ProviderResourcePaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProviderProviderResourceName = os
  .route({
    method: 'POST',
    path: '/provider/{provider}/{resourceName}',
    tags: ['Provider Resources'],
    summary: 'Create Provider Resource',
    successStatus: 201,
    successDescription: 'Successfully created provider resource',
  })
  .input(
    z.object({
      provider: z.enum(['cartesia', '11labs']),
      resourceName: z.literal('pronunciation-dictionary'),
    }),
  )
  .output(ProviderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProviderProviderResourceNameId = os
  .route({
    method: 'GET',
    path: '/provider/{provider}/{resourceName}/{id}',
    tags: ['Provider Resources'],
    summary: 'Get Provider Resource',
    successDescription: 'Successfully retrieved provider resource',
  })
  .input(
    z.object({
      provider: z.enum(['cartesia', '11labs']),
      resourceName: z.literal('pronunciation-dictionary'),
      id: z.uuid(),
    }),
  )
  .output(ProviderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProviderProviderResourceNameId = os
  .route({
    method: 'DELETE',
    path: '/provider/{provider}/{resourceName}/{id}',
    tags: ['Provider Resources'],
    summary: 'Delete Provider Resource',
  })
  .input(
    z.object({
      provider: z.enum(['cartesia', '11labs']),
      resourceName: z.literal('pronunciation-dictionary'),
      id: z.uuid(),
    }),
  )
  .output(ProviderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProviderProviderResourceNameId = os
  .route({
    method: 'PATCH',
    path: '/provider/{provider}/{resourceName}/{id}',
    tags: ['Provider Resources'],
    summary: 'Update Provider Resource',
  })
  .input(
    z.object({
      provider: z.enum(['cartesia', '11labs']),
      resourceName: z.literal('pronunciation-dictionary'),
      id: z.uuid(),
    }),
  )
  .output(ProviderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
