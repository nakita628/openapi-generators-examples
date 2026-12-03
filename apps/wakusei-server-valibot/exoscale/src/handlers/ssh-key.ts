import { os } from '@orpc/server'
import * as v from 'valibot'
import { OperationSchema, SshKeySchema } from '../components'

export const getSshKeyName = os
  .route({
    method: 'GET',
    path: '/ssh-key/{name}',
    tags: ['ssh-key'],
    summary: 'Retrieve SSH key details',
    successDescription: '200',
  })
  .input(v.object({ name: v.string() }))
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
  .input(v.object({ name: v.string() }))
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
  .output(v.partial(v.object({ 'ssh-keys': v.array(SshKeySchema) })))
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)),
        v.description('SSH key name'),
      ),
      'public-key': v.pipe(v.string(), v.description('Public key value')),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
