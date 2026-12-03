import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  ImportSshPublicKeyResponseSchema,
  LoginProfileSchema,
  SshPublicKeySchema,
} from '../components'

export const getV1betaName = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}',
    tags: ['users'],
    description: 'Retrieves an SSH public key.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(SshPublicKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1betaName = os
  .route({
    method: 'DELETE',
    path: '/v1beta/{name}',
    tags: ['users'],
    description: 'Deletes an SSH public key.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1betaName = os
  .route({
    method: 'PATCH',
    path: '/v1beta/{name}',
    tags: ['users'],
    description:
      'Updates an SSH public key and returns the profile information. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      expirationTimeUsec: z
        .string()
        .meta({ description: 'An expiration time in microseconds since epoch.' })
        .exactOptional(),
      fingerprint: z
        .string()
        .meta({
          description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(SshPublicKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaNameLoginProfile = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}/loginProfile',
    tags: ['users'],
    description:
      'Retrieves the profile information used for logging in to a virtual machine on Google Compute Engine.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      projectId: z.string().exactOptional(),
      systemId: z.string().exactOptional(),
      view: z.enum(['LOGIN_PROFILE_VIEW_UNSPECIFIED', 'BASIC', 'SECURITY_KEY']).exactOptional(),
    }),
  )
  .output(LoginProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentSshPublicKeys = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/sshPublicKeys',
    tags: ['users'],
    description: 'Create an SSH public key',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      expirationTimeUsec: z
        .string()
        .meta({ description: 'An expiration time in microseconds since epoch.' })
        .exactOptional(),
      fingerprint: z
        .string()
        .meta({
          description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Output only. The canonical resource name.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(SshPublicKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentImportSshPublicKey = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}:importSshPublicKey',
    tags: ['users'],
    description:
      'Adds an SSH public key and returns the profile information. Default POSIX account information is set when no username and UID exist as part of the login profile.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      projectId: z.string().exactOptional(),
      view: z.enum(['LOGIN_PROFILE_VIEW_UNSPECIFIED', 'BASIC', 'SECURITY_KEY']).exactOptional(),
      expirationTimeUsec: z
        .string()
        .meta({ description: 'An expiration time in microseconds since epoch.' })
        .exactOptional(),
      fingerprint: z
        .string()
        .meta({
          description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Output only. The canonical resource name.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(ImportSshPublicKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
