import { os } from '@orpc/server'
import * as z from 'zod'
import { GenerateOptionsSchema, SkinInfoSchema } from '../components'

export const postGenerateUpload = os
  .route({
    method: 'POST',
    path: '/generate/upload',
    tags: ['generate'],
    successDescription: 'Successfully generated skin info',
  })
  .output(
    z.intersection(
      SkinInfoSchema,
      z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGenerateUrl = os
  .route({
    method: 'POST',
    path: '/generate/url',
    tags: ['generate'],
    successDescription: 'Successfully generated skin info',
  })
  .input(z.intersection(GenerateOptionsSchema, z.object({ url: z.string().exactOptional() })))
  .output(
    z.intersection(
      SkinInfoSchema,
      z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGenerateUser = os
  .route({
    method: 'POST',
    path: '/generate/user',
    tags: ['generate'],
    successDescription: 'Successfully generated skin info',
  })
  .input(
    z.intersection(
      GenerateOptionsSchema,
      z.object({ uuid: z.string().min(32).max(36).exactOptional() }),
    ),
  )
  .output(
    z.intersection(
      SkinInfoSchema,
      z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
