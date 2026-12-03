import { os } from '@orpc/server'
import * as z from 'zod'
import { AliasListResponseSchema, AliasStructSchema, IdResponseSchema } from '../components'

export const getIpaliases = os
  .route({
    method: 'GET',
    path: '/ipaliases',
    tags: ['Aliases'],
    summary: 'List IP aliases',
    successDescription: 'List of IP aliases',
  })
  .input(
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'filter[alias]': z.string().exactOptional(),
      'filter[ip]': z.string().exactOptional(),
      'filter[capture_id]': z.string().exactOptional(),
    }),
  )
  .output(AliasListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpaliases = os
  .route({
    method: 'POST',
    path: '/ipaliases',
    tags: ['Aliases'],
    summary: 'Create IP alias (admin)',
    successStatus: 201,
  })
  .input(AliasStructSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpaliasesAliasId = os
  .route({
    method: 'PUT',
    path: '/ipaliases/{aliasId}',
    tags: ['Aliases'],
    summary: 'Update IP alias (admin)',
    successDescription: 'Updated',
  })
  .input(
    z.object({
      aliasId: z.string(),
      id: z.int().exactOptional(),
      guid: z.string().exactOptional(),
      alias: z.string().exactOptional(),
      ip: z.string().exactOptional(),
      port: z.int().exactOptional(),
      mask: z.int().exactOptional(),
      capture_id: z.string().exactOptional(),
      status: z.boolean().exactOptional(),
      custom_image: z
        .string()
        .meta({ description: 'Optional image URL shown with this alias in the UI / enriched rows' })
        .exactOptional(),
      tag1: z.string().meta({ description: 'Free-form tag (e.g. device type)' }).exactOptional(),
      tag2: z.string().meta({ description: 'Free-form tag (e.g. OS)' }).exactOptional(),
      tag3: z.string().exactOptional(),
      tag4: z.string().exactOptional(),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpaliasesAliasId = os
  .route({
    method: 'DELETE',
    path: '/ipaliases/{aliasId}',
    tags: ['Aliases'],
    summary: 'Delete IP alias (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(z.object({ aliasId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
