import { os } from '@orpc/server'
import * as z from 'zod'
import { LanguageSchema } from '../components'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['Static'],
    summary: 'List of supported languages',
    description: 'Get a list of supported languages',
    successDescription: 'A list of supported languages',
  })
  .output(z.array(LanguageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
