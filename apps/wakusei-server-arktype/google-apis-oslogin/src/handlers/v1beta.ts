import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'expirationTimeUsec?': type('string').describe(
        'An expiration time in microseconds since epoch.',
      ),
      'fingerprint?': type('string').describe(
        'Output only. The SHA-256 fingerprint of the SSH public key.',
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'projectId?': type('string'),
      'systemId?': type('string'),
      'view?': type("'LOGIN_PROFILE_VIEW_UNSPECIFIED' | 'BASIC' | 'SECURITY_KEY'"),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'expirationTimeUsec?': type('string').describe(
        'An expiration time in microseconds since epoch.',
      ),
      'fingerprint?': type('string').describe(
        'Output only. The SHA-256 fingerprint of the SSH public key.',
      ),
      'name?': type('string').describe('Output only. The canonical resource name.'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'projectId?': type('string'),
      'view?': type("'LOGIN_PROFILE_VIEW_UNSPECIFIED' | 'BASIC' | 'SECURITY_KEY'"),
      'expirationTimeUsec?': type('string').describe(
        'An expiration time in microseconds since epoch.',
      ),
      'fingerprint?': type('string').describe(
        'Output only. The SHA-256 fingerprint of the SSH public key.',
      ),
      'name?': type('string').describe('Output only. The canonical resource name.'),
    }),
  )
  .output(ImportSshPublicKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
