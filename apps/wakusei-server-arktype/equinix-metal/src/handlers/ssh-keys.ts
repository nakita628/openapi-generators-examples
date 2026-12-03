import { os } from '@orpc/server'
import { type } from 'arktype'
import { SSHKeyListSchema, SSHKeySchema } from '../components'

export const getSshKeys = os
  .route({
    method: 'GET',
    path: '/ssh-keys',
    tags: ['SSHKeys'],
    summary: 'Retrieve all ssh keys',
    description: 'Returns a collection of the user’s ssh keys.',
    successDescription: 'ok',
  })
  .input(
    type({
      'search?': type('string'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(SSHKeyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSshKeys = os
  .route({
    method: 'POST',
    path: '/ssh-keys',
    tags: ['SSHKeys'],
    summary: 'Create a ssh key for the current user',
    description: 'Creates a ssh key.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    type({
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'instances_ids?': type('string.uuid[]').describe(
        'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
      ),
      'key?': type('string'),
      'label?': type('string'),
      'tags?': type('string[]'),
    }),
  )
  .output(SSHKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSshKeysId = os
  .route({
    method: 'GET',
    path: '/ssh-keys/{id}',
    tags: ['SSHKeys'],
    summary: 'Retrieve a ssh key',
    description: 'Returns a single ssh key if the user has access',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(SSHKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSshKeysId = os
  .route({
    method: 'PUT',
    path: '/ssh-keys/{id}',
    tags: ['SSHKeys'],
    summary: 'Update the ssh key',
    description: 'Updates the ssh key.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'key?': type('string'),
      'label?': type('string'),
      'tags?': type('string[]'),
    }),
  )
  .output(SSHKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSshKeysId = os
  .route({
    method: 'DELETE',
    path: '/ssh-keys/{id}',
    tags: ['SSHKeys'],
    summary: 'Delete the ssh key',
    description: 'Deletes the ssh key.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
