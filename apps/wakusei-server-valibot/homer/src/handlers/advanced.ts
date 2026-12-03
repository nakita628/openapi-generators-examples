import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'filter[category]': v.optional(v.string()),
      'filter[param]': v.optional(v.string()),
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
  .input(v.object({ guid: v.string() }))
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
    v.object({
      guid: v.string(),
      partid: v.optional(v.pipe(v.number(), v.integer())),
      category: v.string(),
      param: v.optional(v.string()),
      data: v.optional(v.object({})),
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
  .input(v.object({ guid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
