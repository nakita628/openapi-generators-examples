import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        shareWith: z.string().meta({ description: 'Username to share with' }),
        token: z.string().meta({ description: 'Token of the share' }),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password of the share' })
          .exactOptional(),
      }),
    )
    .output(z.object({ remoteUrl: z.string() })),
  postOcsV2PhpCloudShares: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares',
      tags: ['request_handler'],
      summary: 'create a new share',
      successDescription: 'Share created successfully',
    })
    .input(
      z.object({
        remote: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Address of the remote' })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Name of the shared resource' })
          .exactOptional(),
        owner: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Display name of the receiver' })
          .exactOptional(),
        sharedBy: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Display name of the sender' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the user that receives the share' })
          .exactOptional(),
        remoteId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
        sharedByFederatedId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Federated ID of the sender' })
          .exactOptional(),
        ownerFederatedId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Federated ID of the receiver' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  postOcsV2PhpCloudSharesIdReshare: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/reshare',
      tags: ['request_handler'],
      summary: 'create re-share on behalf of another user',
      successDescription: 'Remote share returned',
    })
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the user that receives the share' })
          .exactOptional(),
        remoteId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(0n)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ token: z.string(), remoteId: z.string() }),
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
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'New permissions' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  postOcsV2PhpCloudSharesIdAccept: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/accept',
      tags: ['request_handler'],
      summary: 'accept server-to-server share',
      successDescription: 'Share accepted successfully',
    })
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  postOcsV2PhpCloudSharesIdDecline: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/decline',
      tags: ['request_handler'],
      summary: 'decline server-to-server share',
      successDescription: 'Share declined successfully',
    })
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  postOcsV2PhpCloudSharesIdUnshare: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/unshare',
      tags: ['request_handler'],
      summary: 'remove server-to-server share if it was unshared by the owner',
      successDescription: 'Share unshared successfully',
    })
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  postOcsV2PhpCloudSharesIdRevoke: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/revoke',
      tags: ['request_handler'],
      summary: 'federated share was revoked, either by the owner or the re-sharer',
      successDescription: 'Share revoked successfully',
    })
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  postOcsV2PhpCloudSharesIdMove: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/cloud/shares/{id}/move',
      tags: ['request_handler'],
      summary: 'change the owner of a server-to-server share',
      successDescription: 'Share moved successfully',
    })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        remote: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Address of the remote' })
          .exactOptional(),
        remote_id: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ remote: z.string(), owner: z.string() }),
        }),
      }),
    ),
}
