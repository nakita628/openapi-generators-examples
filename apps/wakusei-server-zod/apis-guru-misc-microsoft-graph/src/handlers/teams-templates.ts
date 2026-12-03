import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphTeamsTemplateSchema } from '../components'

export const getTeamsTemplates = os
  .route({
    method: 'GET',
    path: '/teamsTemplates',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Get entities from teamsTemplates',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['id', 'id desc'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('id')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTemplates = os
  .route({
    method: 'POST',
    path: '/teamsTemplates',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Add new entity to teamsTemplates',
    successStatus: 201,
  })
  .input(MicrosoftGraphTeamsTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTemplatesCount = os
  .route({
    method: 'GET',
    path: '/teamsTemplates/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTemplatesTeamsTemplateId = os
  .route({
    method: 'GET',
    path: '/teamsTemplates/{teamsTemplate-id}',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Get entity from teamsTemplates by key',
  })
  .input(
    z.object({
      'teamsTemplate-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('id')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTemplatesTeamsTemplateId = os
  .route({
    method: 'DELETE',
    path: '/teamsTemplates/{teamsTemplate-id}',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Delete entity from teamsTemplates',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'teamsTemplate-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTemplatesTeamsTemplateId = os
  .route({
    method: 'PATCH',
    path: '/teamsTemplates/{teamsTemplate-id}',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Update entity in teamsTemplates',
  })
  .input(z.object({ 'teamsTemplate-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
