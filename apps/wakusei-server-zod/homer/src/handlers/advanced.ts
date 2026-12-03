import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GlobalSettingListResponseSchema,
  GlobalSettingResponseSchema,
  GlobalSettingUpsertSchema,
  IdResponseSchema,
} from '../components'

export const getAdvanced = os
  .route({
    method: 'GET',
    path: '/advanced',
    tags: ['Settings'],
    summary: 'List global settings',
    successDescription: 'List of global settings',
  })
  .input(
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'filter[category]': z.string().exactOptional(),
      'filter[param]': z.string().exactOptional(),
    }),
  )
  .output(GlobalSettingListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdvanced = os
  .route({
    method: 'POST',
    path: '/advanced',
    tags: ['Settings'],
    summary: 'Create global setting (admin)',
    successStatus: 201,
  })
  .input(GlobalSettingUpsertSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdvancedGuid = os
  .route({
    method: 'GET',
    path: '/advanced/{guid}',
    tags: ['Settings'],
    summary: 'Get global setting by GUID',
    successDescription: 'Global setting',
  })
  .input(z.object({ guid: z.string() }))
  .output(GlobalSettingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdvancedGuid = os
  .route({
    method: 'PUT',
    path: '/advanced/{guid}',
    tags: ['Settings'],
    summary: 'Update global setting (admin)',
    successDescription: 'Updated',
  })
  .input(
    z.object({
      guid: z.string(),
      partid: z.int().exactOptional(),
      category: z.string(),
      param: z.string().exactOptional(),
      data: z.object({}).exactOptional(),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdvancedGuid = os
  .route({
    method: 'DELETE',
    path: '/advanced/{guid}',
    tags: ['Settings'],
    summary: 'Delete global setting (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(z.object({ guid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
