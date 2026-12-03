import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenerateOptionsSchema, SkinInfoSchema } from '../components'

export const postGenerateUpload = os
  .route({
    method: 'POST',
    path: '/generate/upload',
    tags: ['generate'],
    successDescription: 'Successfully generated skin info',
  })
  .output(
    v.intersect([
      SkinInfoSchema,
      v.partial(v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGenerateUrl = os
  .route({
    method: 'POST',
    path: '/generate/url',
    tags: ['generate'],
    successDescription: 'Successfully generated skin info',
  })
  .input(v.intersect([GenerateOptionsSchema, v.partial(v.object({ url: v.string() }))]))
  .output(
    v.intersect([
      SkinInfoSchema,
      v.partial(v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) })),
    ]),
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
    v.intersect([
      GenerateOptionsSchema,
      v.partial(v.object({ uuid: v.pipe(v.string(), v.minCodePoints(32), v.maxCodePoints(36)) })),
    ]),
  )
  .output(
    v.intersect([
      SkinInfoSchema,
      v.partial(v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
