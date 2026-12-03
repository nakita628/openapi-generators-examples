import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSpriteSourceIdsJson = os
  .route({
    method: 'GET',
    path: '/sprite/{source_ids}.json',
    tags: ['crate::srv'],
    successDescription: 'Sprite index JSON',
  })
  .input(type({ source_ids: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpriteSourceIdsPng = os
  .route({
    method: 'GET',
    path: '/sprite/{source_ids}.png',
    tags: ['crate::srv'],
    successDescription: 'Combined sprite image',
  })
  .input(type({ source_ids: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
