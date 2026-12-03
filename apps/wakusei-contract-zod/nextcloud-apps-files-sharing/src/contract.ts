import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ token: z.string() })),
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
      z.object({
        token: z.string(),
        file: z.string().default('').exactOptional(),
        x: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
        y: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
        a: z.stringbool().default(false).exactOptional(),
        mimeFallback: z.stringbool().default(false).exactOptional(),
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
      z.object({
        t: z.string().meta({ description: 'Token of the share' }),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Password of the share' })
          .exactOptional(),
        dir: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Subdirectory to get info about' })
          .exactOptional(),
        depth: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(-1n)
          .meta({ description: 'Maximum depth to get info about' })
          .exactOptional(),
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
      z.object({
        shared_with_me: z.string().default('false').exactOptional(),
        reshares: z.string().default('false').exactOptional(),
        subfiles: z.string().default('false').exactOptional(),
        path: z.string().default('').exactOptional(),
        include_tags: z.string().default('false').exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) })),
  postOcsV2PhpAppsFilesSharingApiV1Shares: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares',
      tags: ['shareapi'],
      summary: 'Create a share',
      successDescription: 'Share created',
    })
    .input(
      z.object({
        path: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Path of the share' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'Permissions for the share' })
          .exactOptional(),
        shareType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(-1n)
          .meta({ description: 'Type of the share' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'The entity this should be shared with' })
          .exactOptional(),
        publicUpload: z
          .enum(['true', 'false'])
          .nullable()
          .default(null)
          .meta({ description: 'If public uploading is allowed (deprecated)' })
          .exactOptional(),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password for the share' })
          .exactOptional(),
        sendPasswordByTalk: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Send the password for the share over Talk' })
          .exactOptional(),
        expireDate: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
          })
          .exactOptional(),
        note: z.string().default('').meta({ description: 'Note for the share' }).exactOptional(),
        label: z
          .string()
          .default('')
          .meta({ description: 'Label for the share (only used in link and email)' })
          .exactOptional(),
        attributes: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Additional attributes for the share' })
          .exactOptional(),
        sendMail: z
          .enum(['false', 'true'])
          .nullable()
          .default(null)
          .meta({ description: 'Send a mail to the recipient' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) })),
  getOcsV2PhpAppsFilesSharingApiV1SharesInherited: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited',
      tags: ['shareapi'],
      summary: 'Get all shares relative to a file, including parent folders shares rights',
      successDescription: 'Shares returned',
    })
    .input(z.object({ path: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) })),
  getOcsV2PhpAppsFilesSharingApiV1SharesPending: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending',
      tags: ['shareapi'],
      summary: 'Get all shares that are still pending',
      successDescription: 'Pending shares returned',
    })
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) })),
  getOcsV2PhpAppsFilesSharingApiV1SharesId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
      tags: ['shareapi'],
      summary: 'Get a specific share by id',
      successDescription: 'Share returned',
    })
    .input(
      z.object({ id: z.string(), include_tags: z.stringbool().default(false).exactOptional() }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) })),
  putOcsV2PhpAppsFilesSharingApiV1SharesId: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
      tags: ['shareapi'],
      summary: 'Update a share',
      successDescription: 'Share updated successfully',
    })
    .input(
      z.object({
        id: z.string(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'New permissions' })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New password' })
          .exactOptional(),
        sendPasswordByTalk: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if the password should be send over Talk' })
          .exactOptional(),
        publicUpload: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if public uploading is allowed' })
          .exactOptional(),
        expireDate: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New expiry date' })
          .exactOptional(),
        note: z.string().nullable().default(null).meta({ description: 'New note' }).exactOptional(),
        label: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New label' })
          .exactOptional(),
        hideDownload: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if the download should be hidden' })
          .exactOptional(),
        attributes: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New additional attributes' })
          .exactOptional(),
        sendMail: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
          })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New token' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) })),
  deleteOcsV2PhpAppsFilesSharingApiV1SharesId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
      tags: ['shareapi'],
      summary: 'Delete a share',
      successDescription: 'Share deleted successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      z.object({
        id: z.string(),
        password: z
          .string()
          .default('')
          .meta({
            description: 'the password to check against. Necessary for password protected shares.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  postOcsV2PhpAppsFilesSharingApiV1SharesPendingId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/{id}',
      tags: ['shareapi'],
      summary: 'Accept a share',
      successDescription: 'Share accepted successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  getOcsV2PhpAppsFilesSharingApiV1Deletedshares: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares',
      tags: ['deleted_shareapi'],
      summary: 'Get a list of all deleted shares',
      successDescription: 'Deleted shares returned',
    })
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DeletedShareSchema) }) }),
    ),
  postOcsV2PhpAppsFilesSharingApiV1DeletedsharesId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/{id}',
      tags: ['deleted_shareapi'],
      summary: 'Undelete a deleted share',
      successDescription: 'Share undeleted successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  getOcsV2PhpAppsFilesSharingApiV1Sharees: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/sharees',
      tags: ['shareesapi'],
      summary: 'Search for sharees',
      successDescription: 'Sharees search result returned',
    })
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        itemType: z.string().nullable().default(null).exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        perPage: z.coerce.bigint().pipe(z.int64()).default(200n).exactOptional(),
        shareType: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.coerce.bigint().pipe(z.int64()),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.coerce.bigint().pipe(z.int64())),
                ),
              ])
              .nullable()
              .default(null),
          )
          .exactOptional(),
        lookup: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) })),
  getOcsV2PhpAppsFilesSharingApiV1ShareesRecommended: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/sharees_recommended',
      tags: ['shareesapi'],
      summary: 'Find recommended sharees',
      successDescription: 'Recommended sharees returned',
    })
    .input(
      z.object({
        itemType: z.string(),
        shareType: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.coerce.bigint().pipe(z.int64()),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.coerce.bigint().pipe(z.int64())),
                ),
              ])
              .nullable()
              .default(null),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }) }),
    ),
  getOcsV2PhpAppsFilesSharingApiV1RemoteShares: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares',
      tags: ['remote'],
      summary: 'Get a list of accepted remote shares',
      successDescription: 'Accepted remote shares returned',
    })
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RemoteShareSchema) }) })),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPending: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending',
      tags: ['remote'],
      summary: 'Get list of pending remote shares',
      successDescription: 'Pending remote shares returned',
    })
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RemoteShareSchema) }) })),
  postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
      tags: ['remote'],
      summary: 'Accept a remote share.',
      successDescription: 'Share accepted successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
      tags: ['remote'],
      summary: 'Decline a remote share.',
      successDescription: 'Share declined successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
      tags: ['remote'],
      summary: 'Get info of a remote share',
      successDescription: 'Share returned',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RemoteShareSchema }) })),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
      tags: ['remote'],
      summary: 'Unshare a remote share',
      successDescription: 'Share unshared successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  getOcsV2PhpAppsFilesSharingApiV1Token: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_sharing/api/v1/token',
      tags: ['shareapi'],
      summary: 'Get a unique share token',
      successDescription: 'Token generated successfully',
    })
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string() }) }) }),
    ),
}
