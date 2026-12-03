import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(LanguageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
