import { os } from '@orpc/server'
import * as z from 'zod'

export const getFormrules = os
  .route({ method: 'GET', path: '/formrules/', tags: ['formrules'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFormrules = os
  .route({ method: 'POST', path: '/formrules/', tags: ['formrules'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      edit_url: z.url().max(200),
      id: z.uuid().meta({ readOnly: true }),
      is_active: z.boolean().exactOptional(),
      name: z.string().max(50),
      pdf_url: z.url().max(200).nullable().exactOptional(),
      rules: z.record(z.string(), z.any()),
      url: z.url().meta({ readOnly: true }),
      view_url: z.url().max(200).nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormrulesId = os
  .route({ method: 'GET', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFormrulesId = os
  .route({ method: 'PUT', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      edit_url: z.url().max(200),
      is_active: z.boolean().exactOptional(),
      name: z.string().max(50),
      pdf_url: z.url().max(200).nullable().exactOptional(),
      rules: z.record(z.string(), z.any()),
      url: z.url().meta({ readOnly: true }),
      view_url: z.url().max(200).nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFormrulesId = os
  .route({
    method: 'DELETE',
    path: '/formrules/{id}/',
    tags: ['formrules'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFormrulesId = os
  .route({ method: 'PATCH', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      edit_url: z.url().max(200).exactOptional(),
      is_active: z.boolean().exactOptional(),
      name: z.string().max(50).exactOptional(),
      pdf_url: z.url().max(200).nullable().exactOptional(),
      rules: z.record(z.string(), z.any()).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      view_url: z.url().max(200).nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
