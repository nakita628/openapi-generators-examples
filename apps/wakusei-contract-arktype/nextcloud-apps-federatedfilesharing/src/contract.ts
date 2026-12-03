import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        shareWith: type('string').describe('Username to share with'),
        token: type('string').describe('Token of the share'),
        'password?': type('string').describe('Password of the share'),
      }),
    )
    .output(type({ remoteUrl: 'string' })),
  postOcsV2PhpCloudShares: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares',
      tags: ['request_handler'],
      summary: 'create a new share',
      successDescription: 'Share created successfully',
    })
    .input(
      type({
        'remote?': type('string | null').describe('Address of the remote'),
        'token?': type('string | null').describe('Shared secret between servers'),
        'name?': type('string | null').describe('Name of the shared resource'),
        'owner?': type('string | null').describe('Display name of the receiver'),
        'sharedBy?': type('string | null').describe('Display name of the sender'),
        'shareWith?': type('string | null').describe('ID of the user that receives the share'),
        'remoteId?': type('string | null').describe('ID of the remote'),
        'sharedByFederatedId?': type('string | null').describe('Federated ID of the sender'),
        'ownerFederatedId?': type('string | null').describe('Federated ID of the receiver'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpCloudSharesIdReshare: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/reshare',
      tags: ['request_handler'],
      summary: 'create re-share on behalf of another user',
      successDescription: 'Remote share returned',
    })
    .input(
      type({
        id: type('string'),
        'token?': type('string | null').describe('Shared secret between servers'),
        'shareWith?': type('string | null').describe('ID of the user that receives the share'),
        'remoteId?': type(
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
          .describe('ID of the remote'),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string', remoteId: 'string' }) }),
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
      type({
        id: type('string'),
        'token?': type('string | null').describe('Shared secret between servers'),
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
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpCloudSharesIdAccept: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/accept',
      tags: ['request_handler'],
      summary: 'accept server-to-server share',
      successDescription: 'Share accepted successfully',
    })
    .input(
      type({
        id: type('string'),
        'token?': type('string | null').describe('Shared secret between servers'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpCloudSharesIdDecline: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/decline',
      tags: ['request_handler'],
      summary: 'decline server-to-server share',
      successDescription: 'Share declined successfully',
    })
    .input(
      type({
        id: type('string'),
        'token?': type('string | null').describe('Shared secret between servers'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpCloudSharesIdUnshare: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/unshare',
      tags: ['request_handler'],
      summary: 'remove server-to-server share if it was unshared by the owner',
      successDescription: 'Share unshared successfully',
    })
    .input(
      type({
        id: type('string'),
        'token?': type('string | null').describe('Shared secret between servers'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpCloudSharesIdRevoke: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/revoke',
      tags: ['request_handler'],
      summary: 'federated share was revoked, either by the owner or the re-sharer',
      successDescription: 'Share revoked successfully',
    })
    .input(
      type({
        id: type('string'),
        'token?': type('string | null').describe('Shared secret between servers'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpCloudSharesIdMove: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/move',
      tags: ['request_handler'],
      summary: 'change the owner of a server-to-server share',
      successDescription: 'Share moved successfully',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'token?': type('string | null').describe('Shared secret between servers'),
        'remote?': type('string | null').describe('Address of the remote'),
        'remote_id?': type('string | null').describe('ID of the remote'),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ remote: 'string', owner: 'string' }) }),
      }),
    ),
}
