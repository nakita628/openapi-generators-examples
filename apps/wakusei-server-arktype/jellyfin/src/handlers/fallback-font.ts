import { os } from '@orpc/server'
import { type } from 'arktype'
import { FontFileSchema } from '../components'

export const getFallbackFontFonts = os
  .route({
    method: 'GET',
    path: '/FallbackFont/Fonts',
    tags: ['Subtitle'],
    summary: 'Gets a list of available fallback font files.',
    successDescription: 'Information retrieved.',
  })
  .output(type(FontFileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFallbackFontFontsName = os
  .route({
    method: 'GET',
    path: '/FallbackFont/Fonts/{name}',
    tags: ['Subtitle'],
    summary: 'Gets a fallback font file.',
    successDescription: 'Fallback font file retrieved.',
  })
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
