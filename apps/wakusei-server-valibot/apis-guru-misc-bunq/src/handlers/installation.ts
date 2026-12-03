import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InstallationCreateSchema,
  InstallationListingSchema,
  InstallationReadSchema,
  InstallationSchema,
  InstallationServerPublicKeyListingSchema,
} from '../components'

export const getInstallation = os
  .route({
    method: 'GET',
    path: '/installation',
    tags: ['installation'],
    description:
      'You must have an active session to make this call. This call returns the Id of the the Installation you are using in your session.',
    successDescription:
      'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
  })
  .output(v.array(InstallationListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstallation = os
  .route({
    method: 'POST',
    path: '/installation',
    tags: ['installation'],
    description:
      'This is the only API call that does not require you to use the "X-Bunq-Client-Authentication" and "X-Bunq-Client-Signature" headers.\n You provide the server with the public part of the key pair that you are going to use to create the value of the signature header for all future API calls. The server creates an installation for you. Store the Installation Token and ServerPublicKey from the response. This token is used in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
    successDescription:
      'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
  })
  .input(InstallationSchema)
  .output(InstallationCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstallationInstallationIDServerPublicKey = os
  .route({
    method: 'GET',
    path: '/installation/{installationID}/server-public-key',
    tags: ['server-public-key'],
    description: 'Show the ServerPublicKey for this Installation.',
    successDescription:
      'Using /installation/_/server-public-key you can request the ServerPublicKey again. This is done by referring to the id of the Installation.',
  })
  .input(
    v.object({
      installationID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(InstallationServerPublicKeyListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstallationItemId = os
  .route({
    method: 'GET',
    path: '/installation/{itemId}',
    tags: ['installation'],
    description:
      'You must have an active session to make this call. This call is used to check whether the Id you provide is the Id of your current installation or not.',
    successDescription:
      'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(InstallationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
