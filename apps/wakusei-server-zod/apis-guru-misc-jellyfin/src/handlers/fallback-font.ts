import { os } from '@orpc/server'
import * as z from 'zod'
import { FontFileSchema } from '../components'

export const getFallbackFontFonts = os
  .route({
    method: 'GET',
    path: '/FallbackFont/Fonts',
    tags: ['Subtitle'],
    summary: 'Gets a list of available fallback font files.',
    successDescription: 'Information retrieved.',
  })
  .output(z.array(FontFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFallbackFontFontsName = os
  .route({
    method: 'GET',
    path: '/FallbackFont/Fonts/{name}',
    tags: ['Subtitle'],
    summary: 'Gets a fallback font file.',
    successDescription: 'Fallback font file retrieved.',
  })
  .input(
    z.object({
      name: z.string().meta({ description: 'The name of the fallback font file to get.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
