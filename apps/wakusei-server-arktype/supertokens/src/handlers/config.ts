import { os } from '@orpc/server'
import { type } from 'arktype'
import { StatusOKSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Core'],
    description: 'Get path to the loaded config file\n',
    successDescription: 'get api version',
  })
  .input(type({ 'pid?': type('string') }))
  .output(
    type(type({ 'status?': StatusOKSchema, 'path?': 'string' })).or(
      type({ 'status?': "'NOT_ALLOWED'" }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
