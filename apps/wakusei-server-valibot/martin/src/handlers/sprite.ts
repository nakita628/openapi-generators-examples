import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSpriteSourceIdsJson = os
  .route({
    method: 'GET',
    path: '/sprite/{source_ids}.json',
    tags: ['crate::srv'],
    successDescription: 'Sprite index JSON',
  })
  .input(v.object({ source_ids: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpriteSourceIdsPng = os
  .route({
    method: 'GET',
    path: '/sprite/{source_ids}.png',
    tags: ['crate::srv'],
    successDescription: 'Combined sprite image',
  })
  .input(v.object({ source_ids: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
