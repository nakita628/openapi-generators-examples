import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      shared_with_me: v.optional(v.optional(v.string(), 'false')),
      reshares: v.optional(v.optional(v.string(), 'false')),
      subfiles: v.optional(v.optional(v.string(), 'false')),
      path: v.optional(v.optional(v.string(), '')),
      include_tags: v.optional(v.optional(v.string(), 'false')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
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
    v.object({
      path: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Path of the share')),
      permissions: v.pipe(
        v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        v.description('Permissions for the share'),
      ),
      shareType: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          -1n,
        ),
        v.description('Type of the share'),
      ),
      shareWith: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('The entity this should be shared with'),
      ),
      publicUpload: v.pipe(
        v.optional(v.nullable(v.picklist(['true', 'false'])), null),
        v.description('If public uploading is allowed (deprecated)'),
      ),
      password: v.pipe(v.optional(v.string(), ''), v.description('Password for the share')),
      sendPasswordByTalk: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('Send the password for the share over Talk'),
      ),
      expireDate: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description(
          "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
        ),
      ),
      note: v.pipe(v.optional(v.string(), ''), v.description('Note for the share')),
      label: v.pipe(
        v.optional(v.string(), ''),
        v.description('Label for the share (only used in link and email)'),
      ),
      attributes: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('Additional attributes for the share'),
      ),
      sendMail: v.pipe(
        v.optional(v.nullable(v.picklist(['false', 'true'])), null),
        v.description('Send a mail to the recipient'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1SharesInherited = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited',
    tags: ['shareapi'],
    summary: 'Get all shares relative to a file, including parent folders shares rights',
    successDescription: 'Shares returned',
  })
  .input(v.object({ path: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1SharesPending = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending',
    tags: ['shareapi'],
    summary: 'Get all shares that are still pending',
    successDescription: 'Pending shares returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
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
    v.object({
      id: v.string(),
      include_tags: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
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
    v.object({
      id: v.string(),
      permissions: v.optional(
        v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description('New permissions'),
        ),
      ),
      password: v.optional(
        v.pipe(v.optional(v.nullable(v.string()), null), v.description('New password')),
      ),
      sendPasswordByTalk: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if the password should be send over Talk'),
        ),
      ),
      publicUpload: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if public uploading is allowed'),
        ),
      ),
      expireDate: v.optional(
        v.pipe(v.optional(v.nullable(v.string()), null), v.description('New expiry date')),
      ),
      note: v.optional(v.pipe(v.optional(v.nullable(v.string()), null), v.description('New note'))),
      label: v.optional(
        v.pipe(v.optional(v.nullable(v.string()), null), v.description('New label')),
      ),
      hideDownload: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if the download should be hidden'),
        ),
      ),
      attributes: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New additional attributes'),
        ),
      ),
      sendMail: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
          ),
        ),
      ),
      token: v.optional(
        v.pipe(v.optional(v.nullable(v.string()), null), v.description('New token')),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesSharingApiV1SharesId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
    tags: ['shareapi'],
    summary: 'Delete a share',
    successDescription: 'Share deleted successfully',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      id: v.string(),
      password: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description('the password to check against. Necessary for password protected shares.'),
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesSharingApiV1SharesPendingId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/{id}',
    tags: ['shareapi'],
    summary: 'Accept a share',
    successDescription: 'Share accepted successfully',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1Deletedshares = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares',
    tags: ['deleted_shareapi'],
    summary: 'Get a list of all deleted shares',
    successDescription: 'Deleted shares returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(DeletedShareSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesSharingApiV1DeletedsharesId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/{id}',
    tags: ['deleted_shareapi'],
    summary: 'Undelete a deleted share',
    successDescription: 'Share undeleted successfully',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      search: v.optional(v.optional(v.string(), '')),
      itemType: v.optional(v.optional(v.nullable(v.string()), null)),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      perPage: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '200',
        ),
      ),
      shareType: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  ),
                ),
              ]),
            ),
          ),
          null,
        ),
      ),
      lookup: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) }))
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
    v.object({
      itemType: v.string(),
      shareType: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  ),
                ),
              ]),
            ),
          ),
          null,
        ),
      ),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1RemoteShares = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares',
    tags: ['remote'],
    summary: 'Get a list of accepted remote shares',
    successDescription: 'Accepted remote shares returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RemoteShareSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPending = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending',
    tags: ['remote'],
    summary: 'Get list of pending remote shares',
    successDescription: 'Pending remote shares returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RemoteShareSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
    tags: ['remote'],
    summary: 'Accept a remote share.',
    successDescription: 'Share accepted successfully',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
    tags: ['remote'],
    summary: 'Decline a remote share.',
    successDescription: 'Share declined successfully',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
    tags: ['remote'],
    summary: 'Get info of a remote share',
    successDescription: 'Share returned',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RemoteShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
    tags: ['remote'],
    summary: 'Unshare a remote share',
    successDescription: 'Share unshared successfully',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesSharingApiV1Token = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_sharing/api/v1/token',
    tags: ['shareapi'],
    summary: 'Get a unique share token',
    successDescription: 'Token generated successfully',
  })
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.string() }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
