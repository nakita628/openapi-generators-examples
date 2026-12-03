import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'userId?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      publicKey: type('string').describe(
        'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
      ),
      userId: type('number.integer').describe('ID of the user to assign the new key to. '),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
