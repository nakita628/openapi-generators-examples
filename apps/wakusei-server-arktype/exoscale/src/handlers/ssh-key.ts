import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationSchema, SshKeySchema } from '../components'

export const getSshKeyName = os
  .route({
    method: 'GET',
    path: '/ssh-key/{name}',
    tags: ['ssh-key'],
    summary: 'Retrieve SSH key details',
    successDescription: '200',
  })
  .input(type({ name: type('string') }))
  .output(SshKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSshKeyName = os
  .route({
    method: 'DELETE',
    path: '/ssh-key/{name}',
    tags: ['ssh-key'],
    summary: 'Delete a SSH key',
    successDescription: '200',
  })
  .input(type({ name: type('string') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSshKey = os
  .route({
    method: 'GET',
    path: '/ssh-key',
    tags: ['ssh-key'],
    summary: 'List SSH keys',
    successDescription: '200',
  })
  .output(type({ 'ssh-keys?': type(SshKeySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSshKey = os
  .route({
    method: 'POST',
    path: '/ssh-key',
    tags: ['ssh-key'],
    summary: 'Import SSH key',
    successDescription: '200',
  })
  .input(
    type({
      name: type('string')
        .and(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
        .describe('SSH key name'),
      'public-key': type('string').describe('Public key value'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
