import { os } from '@orpc/server'
import * as z from 'zod'

export const getSdfSpriteSourceIdsJson = os
  .route({
    method: 'GET',
    path: '/sdf_sprite/{source_ids}.json',
    tags: ['crate::srv'],
    successDescription: 'SDF sprite index JSON',
  })
  .input(z.object({ source_ids: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSdfSpriteSourceIdsPng = os
  .route({
    method: 'GET',
    path: '/sdf_sprite/{source_ids}.png',
    tags: ['crate::srv'],
    successDescription: 'Combined signed-distance-field sprite image',
  })
  .input(z.object({ source_ids: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
