import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenerateOptionsSchema, SkinInfoSchema } from '../components'

export const postGenerateUpload = os
  .route({
    method: 'POST',
    path: '/generate/upload',
    tags: ['generate'],
    successDescription: 'Successfully generated skin info',
  })
  .output(
    type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGenerateUrl = os
  .route({
    method: 'POST',
    path: '/generate/url',
    tags: ['generate'],
    successDescription: 'Successfully generated skin info',
  })
  .input(type(GenerateOptionsSchema).and(type({ 'url?': 'string' })))
  .output(
    type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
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
    type(GenerateOptionsSchema).and(
      type({
        'uuid?': type('string')
          .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
  )
  .output(
    type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
