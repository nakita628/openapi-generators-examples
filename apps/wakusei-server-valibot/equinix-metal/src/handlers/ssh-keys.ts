import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      search: v.optional(v.string()),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      instances_ids: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
          ),
        ),
      ),
      key: v.optional(v.string()),
      label: v.optional(v.string()),
      tags: v.optional(v.array(v.string())),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      key: v.optional(v.string()),
      label: v.optional(v.string()),
      tags: v.optional(v.array(v.string())),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
