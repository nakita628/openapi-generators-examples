import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      updateMask: v.optional(v.string()),
      expirationTimeUsec: v.optional(
        v.pipe(v.string(), v.description('An expiration time in microseconds since epoch.')),
      ),
      fingerprint: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The SHA-256 fingerprint of the SSH public key.'),
          v.metadata({ readOnly: true }),
        ),
      ),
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
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      projectId: v.optional(v.string()),
      systemId: v.optional(v.string()),
      view: v.optional(v.picklist(['LOGIN_PROFILE_VIEW_UNSPECIFIED', 'BASIC', 'SECURITY_KEY'])),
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
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      expirationTimeUsec: v.optional(
        v.pipe(v.string(), v.description('An expiration time in microseconds since epoch.')),
      ),
      fingerprint: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The SHA-256 fingerprint of the SSH public key.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The canonical resource name.'),
          v.metadata({ readOnly: true }),
        ),
      ),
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
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      projectId: v.optional(v.string()),
      view: v.optional(v.picklist(['LOGIN_PROFILE_VIEW_UNSPECIFIED', 'BASIC', 'SECURITY_KEY'])),
      expirationTimeUsec: v.optional(
        v.pipe(v.string(), v.description('An expiration time in microseconds since epoch.')),
      ),
      fingerprint: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The SHA-256 fingerprint of the SSH public key.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The canonical resource name.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .output(ImportSshPublicKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
