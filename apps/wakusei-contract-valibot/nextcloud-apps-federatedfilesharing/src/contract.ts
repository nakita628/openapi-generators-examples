import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { OCSMetaSchema } from './components'

export const contract = {
  postIndexPhpAppsFederatedfilesharingCreateFederatedShare: oc
    .route({
      method: 'POST',
      path: '/index.php/apps/federatedfilesharing/createFederatedShare',
      tags: ['mount_public_link'],
      summary: 'send federated share to a user of a public link',
      successDescription: 'Remote URL returned',
    })
    .input(
      v.object({
        shareWith: v.pipe(v.string(), v.description('Username to share with')),
        token: v.pipe(v.string(), v.description('Token of the share')),
        password: v.pipe(v.optional(v.string(), ''), v.description('Password of the share')),
      }),
    )
    .output(v.object({ remoteUrl: v.string() })),
  postOcsV2PhpCloudShares: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares',
      tags: ['request_handler'],
      summary: 'create a new share',
      successDescription: 'Share created successfully',
    })
    .input(
      v.object({
        remote: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Address of the remote'),
        ),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        name: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Name of the shared resource'),
        ),
        owner: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Display name of the receiver'),
        ),
        sharedBy: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Display name of the sender'),
        ),
        shareWith: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the user that receives the share'),
        ),
        remoteId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the remote'),
        ),
        sharedByFederatedId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Federated ID of the sender'),
        ),
        ownerFederatedId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Federated ID of the receiver'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  postOcsV2PhpCloudSharesIdReshare: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/reshare',
      tags: ['request_handler'],
      summary: 'create re-share on behalf of another user',
      successDescription: 'Remote share returned',
    })
    .input(
      v.object({
        id: v.string(),
        token: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Shared secret between servers'),
          ),
        ),
        shareWith: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('ID of the user that receives the share'),
          ),
        ),
        remoteId: v.optional(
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
              0n,
            ),
            v.description('ID of the remote'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ token: v.string(), remoteId: v.string() }),
        }),
      }),
    ),
  postOcsV2PhpCloudSharesIdPermissions: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/permissions',
      tags: ['request_handler'],
      summary: 'Update share information to keep federated re-shares in sync.',
      successDescription: 'Permissions updated successfully',
    })
    .input(
      v.object({
        id: v.string(),
        token: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Shared secret between servers'),
          ),
        ),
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
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  postOcsV2PhpCloudSharesIdAccept: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/accept',
      tags: ['request_handler'],
      summary: 'accept server-to-server share',
      successDescription: 'Share accepted successfully',
    })
    .input(
      v.object({
        id: v.string(),
        token: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Shared secret between servers'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  postOcsV2PhpCloudSharesIdDecline: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/decline',
      tags: ['request_handler'],
      summary: 'decline server-to-server share',
      successDescription: 'Share declined successfully',
    })
    .input(
      v.object({
        id: v.string(),
        token: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Shared secret between servers'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  postOcsV2PhpCloudSharesIdUnshare: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/unshare',
      tags: ['request_handler'],
      summary: 'remove server-to-server share if it was unshared by the owner',
      successDescription: 'Share unshared successfully',
    })
    .input(
      v.object({
        id: v.string(),
        token: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Shared secret between servers'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  postOcsV2PhpCloudSharesIdRevoke: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/revoke',
      tags: ['request_handler'],
      summary: 'federated share was revoked, either by the owner or the re-sharer',
      successDescription: 'Share revoked successfully',
    })
    .input(
      v.object({
        id: v.string(),
        token: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Shared secret between servers'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  postOcsV2PhpCloudSharesIdMove: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/move',
      tags: ['request_handler'],
      summary: 'change the owner of a server-to-server share',
      successDescription: 'Share moved successfully',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64' }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Shared secret between servers'),
          ),
        ),
        remote: v.optional(
          v.pipe(v.optional(v.nullable(v.string()), null), v.description('Address of the remote')),
        ),
        remote_id: v.optional(
          v.pipe(v.optional(v.nullable(v.string()), null), v.description('ID of the remote')),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ remote: v.string(), owner: v.string() }),
        }),
      }),
    ),
}
