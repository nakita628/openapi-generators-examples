import { os } from '@orpc/server'
import * as v from 'valibot'
import { SSHKeyCollectionResponseSchema, SSHKeyResponseSchema } from '../components'

export const getSshKeys = os
  .route({
    method: 'GET',
    path: '/ssh-keys',
    tags: ['SSH Keys'],
    summary: 'Get metadata for a list of SSH Keys',
    description:
      'Returns a list of SSH Keys within the account. Can be filtered for a single user.',
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      userId: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SSHKeyCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSshKeys = os
  .route({
    method: 'POST',
    path: '/ssh-keys',
    tags: ['SSH Keys'],
    summary: 'Create a new SSH Key',
    description:
      "Create a new SSH Key for a user. Provide the Public Key as formatted from the ssh-keygen command (openssh format or RFC-4716 format).\n\nIf you'd prefer to let us generate your key automatically, you can log in to your account via the web portal and set up new keys via the SSH Keys page. ",
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      publicKey: v.pipe(
        v.string(),
        v.description(
          'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
        ),
      ),
      userId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the user to assign the new key to. '),
      ),
    }),
  )
  .output(SSHKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSshKeysId = os
  .route({
    method: 'GET',
    path: '/ssh-keys/{id}',
    tags: ['SSH Keys'],
    summary: 'Get metadata for an SSH Key',
    description: 'Return the information for a single SSH Key',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ id: v.string() }))
  .output(SSHKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSshKeysId = os
  .route({
    method: 'DELETE',
    path: '/ssh-keys/{id}',
    tags: ['SSH Keys'],
    summary: 'Delete an SSH Key',
    description:
      'Delete the specified SSH key. This will not delete or deactivate the user tied to the key.',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
