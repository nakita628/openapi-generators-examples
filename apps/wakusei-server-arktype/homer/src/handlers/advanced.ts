import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'filter[category]?': type('string'),
      'filter[param]?': type('string'),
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
  .input(type({ guid: type('string') }))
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
    type({
      guid: type('string'),
      'partid?': type('number.integer'),
      category: type('string'),
      'param?': type('string'),
      'data?': type({}),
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
  .input(type({ guid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
