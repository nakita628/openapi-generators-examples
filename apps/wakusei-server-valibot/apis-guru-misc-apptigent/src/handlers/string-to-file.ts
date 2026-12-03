import { os } from '@orpc/server'
import * as v from 'valibot'
import { InputStringToFileSchema } from '../components'

export const postStringToFile = os
  .route({
    method: 'POST',
    path: '/StringToFile',
    tags: ['Text'],
    summary: 'Text - String to File',
    description: 'Convert text string to file',
  })
  .input(InputStringToFileSchema)
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
