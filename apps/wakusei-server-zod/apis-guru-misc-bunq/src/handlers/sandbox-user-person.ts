import { os } from '@orpc/server'
import { SandboxUserPersonCreateSchema, SandboxUserPersonSchema } from '../components'

export const postSandboxUserPerson = os
  .route({
    method: 'POST',
    path: '/sandbox-user-person',
    tags: ['sandbox-user-person'],
    description: 'Used to create a sandbox userPerson.',
    successDescription: 'Used to create a sandbox userPerson.',
  })
  .input(SandboxUserPersonSchema)
  .output(SandboxUserPersonCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
