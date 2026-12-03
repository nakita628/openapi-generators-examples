import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      search: z.string().exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      instances_ids: z
        .array(z.uuid())
        .meta({
          description:
            'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
        })
        .exactOptional(),
      key: z.string().exactOptional(),
      label: z.string().exactOptional(),
      tags: z.array(z.string()).exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      key: z.string().exactOptional(),
      label: z.string().exactOptional(),
      tags: z.array(z.string()).exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
