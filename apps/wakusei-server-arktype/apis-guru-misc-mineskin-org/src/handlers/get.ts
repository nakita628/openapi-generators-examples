import { os } from '@orpc/server'
import { type } from 'arktype'
import { PartialSkinInfoSchema, SkinInfoSchema } from '../components'

export const getGetDelay = os
  .route({
    method: 'GET',
    path: '/get/delay',
    tags: ['get'],
    successDescription: 'Delay info for the requesting client',
  })
  .output(
    type({
      'delay?': 'number.integer',
      'next?': 'number.integer',
      'nextRelative?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGetIdId = os
  .route({
    method: 'GET',
    path: '/get/id/{id}',
    tags: ['get'],
    description: 'Deprecated. Use /get/uuid instead.',
    successDescription: 'Skin Info',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(SkinInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGetListPage = os
  .route({
    method: 'GET',
    path: '/get/list/{page}',
    tags: ['get'],
    successDescription: 'Skin Info List',
  })
  .input(
    type({
      page: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'filter?': 'string',
      page: type({
        'amount?': 'number.integer',
        'index?': 'number.integer',
        'total?': 'number.integer',
      }),
      skins: type(PartialSkinInfoSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGetUuidUuid = os
  .route({
    method: 'GET',
    path: '/get/uuid/{uuid}',
    tags: ['get'],
    successDescription: 'Skin Info',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(SkinInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
