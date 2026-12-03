import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  DeletedShareSchema,
  OCSMetaSchema,
  RemoteShareSchema,
  ShareInfoSchema,
  ShareSchema,
  ShareesRecommendedResultSchema,
  ShareesSearchResultSchema,
} from './components'

export const contract = {
  getIndexPhpSTokenPreview: oc
    .route({
      method: 'GET',
      path: '/index.php/s/{token}/preview',
      tags: ['public_preview'],
      summary: 'Get a direct link preview for a shared file',
      successDescription: 'Preview returned',
    })
    .input(type({ token: type('string') })),
  getIndexPhpAppsFilesSharingPublicpreviewToken: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/files_sharing/publicpreview/{token}',
      tags: ['public_preview'],
      summary: 'Get a preview for a public share',
      description:
        'For shares pointing to a single file, the file parameter is ignored. For folder shares, file must be the relative path to a file inside the shared folder.',
      successDescription: 'Preview returned',
    })
    .input(
      type({
        token: type('string'),
        'file?': type('string'),
        'x?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'y?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postIndexPhpAppsFilesSharingShareinfo: oc
    .route({
      method: 'POST',
      path: '/index.php/apps/files_sharing/shareinfo',
      tags: ['share_info'],
      summary: 'Get the info about a share',
      successDescription: 'Share info returned',
    })
    .input(
      type({
        t: type('string').describe('Token of the share'),
        'password?': type('string | null').describe('Password of the share'),
        'dir?': type('string | null').describe('Subdirectory to get info about'),
        'depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum depth to get info about'),
      }),
    )
    .output(ShareInfoSchema),
  getOcsV2PhpAppsFilesSharingApiV1Shares: oc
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
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })),
  postOcsV2PhpAppsFilesSharingApiV1Shares: oc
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
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })),
  getOcsV2PhpAppsFilesSharingApiV1SharesInherited: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited',
      tags: ['shareapi'],
      summary: 'Get all shares relative to a file, including parent folders shares rights',
      successDescription: 'Shares returned',
    })
    .input(type({ path: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })),
  getOcsV2PhpAppsFilesSharingApiV1SharesPending: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending',
      tags: ['shareapi'],
      summary: 'Get all shares that are still pending',
      successDescription: 'Pending shares returned',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })),
  getOcsV2PhpAppsFilesSharingApiV1SharesId: oc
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
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })),
  putOcsV2PhpAppsFilesSharingApiV1SharesId: oc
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
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })),
  deleteOcsV2PhpAppsFilesSharingApiV1SharesId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
      tags: ['shareapi'],
      summary: 'Delete a share',
      successDescription: 'Share deleted successfully',
    })
    .input(type({ id: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmail: oc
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
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpAppsFilesSharingApiV1SharesPendingId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/{id}',
      tags: ['shareapi'],
      summary: 'Accept a share',
      successDescription: 'Share accepted successfully',
    })
    .input(type({ id: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  getOcsV2PhpAppsFilesSharingApiV1Deletedshares: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares',
      tags: ['deleted_shareapi'],
      summary: 'Get a list of all deleted shares',
      successDescription: 'Deleted shares returned',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(DeletedShareSchema).array() }) })),
  postOcsV2PhpAppsFilesSharingApiV1DeletedsharesId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/{id}',
      tags: ['deleted_shareapi'],
      summary: 'Undelete a deleted share',
      successDescription: 'Share undeleted successfully',
    })
    .input(type({ id: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  getOcsV2PhpAppsFilesSharingApiV1Sharees: oc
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
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) })),
  getOcsV2PhpAppsFilesSharingApiV1ShareesRecommended: oc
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
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }) })),
  getOcsV2PhpAppsFilesSharingApiV1RemoteShares: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares',
      tags: ['remote'],
      summary: 'Get a list of accepted remote shares',
      successDescription: 'Accepted remote shares returned',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RemoteShareSchema).array() }) })),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPending: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending',
      tags: ['remote'],
      summary: 'Get list of pending remote shares',
      successDescription: 'Pending remote shares returned',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RemoteShareSchema).array() }) })),
  postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
      tags: ['remote'],
      summary: 'Accept a remote share.',
      successDescription: 'Share accepted successfully',
    })
    .input(type({ id: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
      tags: ['remote'],
      summary: 'Decline a remote share.',
      successDescription: 'Share declined successfully',
    })
    .input(type({ id: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
      tags: ['remote'],
      summary: 'Get info of a remote share',
      successDescription: 'Share returned',
    })
    .input(type({ id: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RemoteShareSchema }) })),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
      tags: ['remote'],
      summary: 'Unshare a remote share',
      successDescription: 'Share unshared successfully',
    })
    .input(type({ id: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  getOcsV2PhpAppsFilesSharingApiV1Token: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/token',
      tags: ['shareapi'],
      summary: 'Get a unique share token',
      successDescription: 'Token generated successfully',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string' }) }) })),
}
