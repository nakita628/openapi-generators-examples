import { os } from '@orpc/server'
import { InputJoinStringsSchema, OutputStringSchema } from '../components'

export const postJoinStrings = os
  .route({
    method: 'POST',
    path: '/JoinStrings',
    tags: ['Text'],
    summary: 'Text - Join strings',
    description: 'Join a collection of strings',
  })
  .input(InputJoinStringsSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
