import { os } from '@orpc/server'
import { InputSplitStringSchema, OutputStringArraySchema } from '../components'

export const postSplitString = os
  .route({
    method: 'POST',
    path: '/SplitString',
    tags: ['Text'],
    summary: 'Text - Split string',
    description: 'Split a string based upon one or more characters',
  })
  .input(InputSplitStringSchema)
  .output(OutputStringArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
