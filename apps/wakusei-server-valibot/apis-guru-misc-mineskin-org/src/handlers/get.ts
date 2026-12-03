import { os } from '@orpc/server'
import * as v from 'valibot'
import { PartialSkinInfoSchema, SkinInfoSchema } from '../components'

export const getGetDelay = os
  .route({
    method: 'GET',
    path: '/get/delay',
    tags: ['get'],
    successDescription: 'Delay info for the requesting client',
  })
  .output(
    v.partial(
      v.object({
        delay: v.pipe(v.number(), v.integer()),
        next: v.pipe(v.number(), v.integer()),
        nextRelative: v.pipe(v.number(), v.integer()),
      }),
    ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(
    v.object({
      filter: v.optional(v.string()),
      page: v.partial(
        v.object({
          amount: v.pipe(v.number(), v.integer()),
          index: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
      skins: v.array(PartialSkinInfoSchema),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SkinInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
