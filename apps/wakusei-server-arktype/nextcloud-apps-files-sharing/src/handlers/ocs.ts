import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeletedShareSchema,
  OCSMetaSchema,
  RemoteShareSchema,
  ShareSchema,
  ShareesRecommendedResultSchema,
  ShareesSearchResultSchema,
} from '../components'

export const getOcsV2PhpAppsFilesSharingApiV1Shares = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares',
    tags: ['shareapi'],
    summary: 'Get shares of the current user',
    successDescription: 'Shares returned',
  })
  .input(
    type({
      'shared_with_me?': type('string'),
      'reshares?': type('string'),
      'subfiles?': type('string'),
      'path?': type('string'),
      'include_tags?': type('string'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesSharingApiV1Shares = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares',
    tags: ['shareapi'],
    summary: 'Create a share',
    successDescription: 'Share created',
  })
  .input(
    type({
      'path?': type('string | null').describe('Path of the share'),
      'permissions?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Permissions for the share'),
      'shareType?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Type of the share'),
      'shareWith?': type('string | null').describe('The entity this should be shared with'),
      'publicUpload?': type("'true' | 'false' | null").describe(
        'If public uploading is allowed (deprecated)',
      ),
      'password?': type('string').describe('Password for the share'),
      'sendPasswordByTalk?': type('string | null').describe(
        'Send the password for the share over Talk',
      ),
      'expireDate?': type('string | null').describe(
        "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
      ),
      'note?': type('string').describe('Note for the share'),
      'label?': type('string').describe('Label for the share (only used in link and email)'),
      'attributes?': type('string | null').describe('Additional attributes for the share'),
      'sendMail?': type("'false' | 'true' | null").describe('Send a mail to the recipient'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1SharesInherited = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited',
    tags: ['shareapi'],
    summary: 'Get all shares relative to a file, including parent folders shares rights',
    successDescription: 'Shares returned',
  })
  .input(type({ path: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1SharesPending = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending',
    tags: ['shareapi'],
    summary: 'Get all shares that are still pending',
    successDescription: 'Pending shares returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1SharesId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
    tags: ['shareapi'],
    summary: 'Get a specific share by id',
    successDescription: 'Share returned',
  })
  .input(
    type({
      id: type('string'),
      'include_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsFilesSharingApiV1SharesId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
    tags: ['shareapi'],
    summary: 'Update a share',
    successDescription: 'Share updated successfully',
  })
  .input(
    type({
      id: type('string'),
      'permissions?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('New permissions'),
      'password?': type('string | null').describe('New password'),
      'sendPasswordByTalk?': type('string | null').describe(
        'New condition if the password should be send over Talk',
      ),
      'publicUpload?': type('string | null').describe(
        'New condition if public uploading is allowed',
      ),
      'expireDate?': type('string | null').describe('New expiry date'),
      'note?': type('string | null').describe('New note'),
      'label?': type('string | null').describe('New label'),
      'hideDownload?': type('string | null').describe(
        'New condition if the download should be hidden',
      ),
      'attributes?': type('string | null').describe('New additional attributes'),
      'sendMail?': type('string | null').describe(
        'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
      ),
      'token?': type('string | null').describe('New token'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesSharingApiV1SharesId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
    tags: ['shareapi'],
    summary: 'Delete a share',
    successDescription: 'Share deleted successfully',
  })
  .input(type({ id: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmail = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}/send-email',
    tags: ['shareapi'],
    summary:
      'Send a mail notification again for a share. The mail_send option must be enabled for the given share.',
    successDescription: 'The email notification was sent successfully',
  })
  .input(
    type({
      id: type('string'),
      'password?': type('string').describe(
        'the password to check against. Necessary for password protected shares.',
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesSharingApiV1SharesPendingId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/{id}',
    tags: ['shareapi'],
    summary: 'Accept a share',
    successDescription: 'Share accepted successfully',
  })
  .input(type({ id: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1Deletedshares = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares',
    tags: ['deleted_shareapi'],
    summary: 'Get a list of all deleted shares',
    successDescription: 'Deleted shares returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(DeletedShareSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesSharingApiV1DeletedsharesId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/{id}',
    tags: ['deleted_shareapi'],
    summary: 'Undelete a deleted share',
    successDescription: 'Share undeleted successfully',
  })
  .input(type({ id: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1Sharees = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/sharees',
    tags: ['shareesapi'],
    summary: 'Search for sharees',
    successDescription: 'Sharees search result returned',
  })
  .input(
    type({
      'search?': type('string'),
      'itemType?': type('string | null'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'perPage?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'shareType?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1ShareesRecommended = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/sharees_recommended',
    tags: ['shareesapi'],
    summary: 'Find recommended sharees',
    successDescription: 'Recommended sharees returned',
  })
  .input(
    type({
      itemType: type('string'),
      'shareType?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1RemoteShares = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares',
    tags: ['remote'],
    summary: 'Get a list of accepted remote shares',
    successDescription: 'Accepted remote shares returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RemoteShareSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPending = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending',
    tags: ['remote'],
    summary: 'Get list of pending remote shares',
    successDescription: 'Pending remote shares returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RemoteShareSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
    tags: ['remote'],
    summary: 'Accept a remote share.',
    successDescription: 'Share accepted successfully',
  })
  .input(type({ id: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
    tags: ['remote'],
    summary: 'Decline a remote share.',
    successDescription: 'Share declined successfully',
  })
  .input(type({ id: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
    tags: ['remote'],
    summary: 'Get info of a remote share',
    successDescription: 'Share returned',
  })
  .input(type({ id: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: RemoteShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
    tags: ['remote'],
    summary: 'Unshare a remote share',
    successDescription: 'Share unshared successfully',
  })
  .input(type({ id: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1Token = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/token',
    tags: ['shareapi'],
    summary: 'Get a unique share token',
    successDescription: 'Token generated successfully',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
