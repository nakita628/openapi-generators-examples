import { os } from '@orpc/server'
import { ServerErrorCreateSchema, ServerErrorSchema } from '../components'

export const postServerError = os
  .route({
    method: 'POST',
    path: '/server-error',
    tags: ['server-error'],
    description: 'An endpoint that will always throw an error.',
    successDescription: 'An endpoint that will always throw an error.',
  })
  .input(ServerErrorSchema)
  .output(ServerErrorCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
