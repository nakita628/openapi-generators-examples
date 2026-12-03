import { os } from '@orpc/server'
import * as z from 'zod'

export const postApiAuth = os
  .route({
    method: 'POST',
    path: '/api/auth',
    tags: ['Auth'],
    summary: 'Dashboard Authentication',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      password: z.string().meta({ description: 'Password' }),
      ttl: z.int().meta({ description: 'Token Time to Live (in hours)' }).exactOptional(),
      username: z.string().meta({ description: 'Username' }),
    }),
  )
  .output(
    z.object({
      permissions: z
        .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
        .meta({ description: 'List of permissions acquired' }),
      pwdExpirationDate: z.string().meta({ description: 'Password expiration date' }),
      pwdUpdateRequired: z.boolean().meta({ description: 'Is password update required?' }),
      sso: z.boolean().meta({ description: 'Uses single sign on?' }),
      token: z.string().meta({ description: 'Authentication Token' }),
      username: z.string().meta({ description: 'Username' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthCheck = os
  .route({
    method: 'POST',
    path: '/api/auth/check',
    tags: ['Auth'],
    summary: 'Check token Authentication',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ token: z.string() }))
  .output(
    z.object({
      permissions: z
        .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
        .meta({ description: 'List of permissions acquired' }),
      pwdUpdateRequired: z.boolean().meta({ description: 'Is password update required?' }),
      sso: z.boolean().meta({ description: 'Uses single sign on?' }),
      username: z.string().meta({ description: 'Username' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthLogout = os
  .route({
    method: 'POST',
    path: '/api/auth/logout',
    tags: ['Auth'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImage = os
  .route({ method: 'GET', path: '/api/block/image', tags: ['Rbd'], summary: 'Display Rbd Images' })
  .input(
    z.object({
      pool_name: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      namespace: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
        value: z.array(z.string()).meta({ description: '' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImage = os
  .route({
    method: 'POST',
    path: '/api/block/image',
    tags: ['Rbd'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      configuration: z.string().exactOptional(),
      data_pool: z.string().exactOptional(),
      features: z.string().exactOptional(),
      metadata: z.string().exactOptional(),
      mirror_mode: z.string().exactOptional(),
      name: z.string(),
      namespace: z.string().exactOptional(),
      obj_size: z.int().exactOptional(),
      pool_name: z.string(),
      schedule_interval: z.string().default('').exactOptional(),
      size: z.int(),
      stripe_count: z.int().exactOptional(),
      stripe_unit: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageCloneFormatVersion = os
  .route({
    method: 'GET',
    path: '/api/block/image/clone_format_version',
    tags: ['Rbd'],
    description: 'Return the RBD clone format version.\n        ',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageDefaultFeatures = os
  .route({ method: 'GET', path: '/api/block/image/default_features', tags: ['Rbd'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageTrash = os
  .route({
    method: 'GET',
    path: '/api/block/image/trash',
    tags: ['RbdTrash'],
    summary: 'Get RBD Trash Details by pool name',
    description: 'List all entries from trash.',
  })
  .input(
    z.object({
      pool_name: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
        status: z.int().meta({ description: '' }).exactOptional(),
        value: z.array(z.string()).meta({ description: '' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageTrashPurge = os
  .route({
    method: 'POST',
    path: '/api/block/image/trash/purge',
    tags: ['RbdTrash'],
    description: 'Remove all expired images from trash.',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      pool_name: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockImageTrashImageIdSpec = os
  .route({
    method: 'DELETE',
    path: '/api/block/image/trash/{image_id_spec}',
    tags: ['RbdTrash'],
    description:
      'Delete an image from trash.\n        If image deferment time has not expired you can not removed it unless use force.\n        But an actively in-use by clones or has snapshots can not be removed.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ image_id_spec: z.string(), force: z.stringbool().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageTrashImageIdSpecRestore = os
  .route({
    method: 'POST',
    path: '/api/block/image/trash/{image_id_spec}/restore',
    tags: ['RbdTrash'],
    description: 'Restore an image from trash.',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ image_id_spec: z.string(), new_image_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageImageSpec = os
  .route({
    method: 'GET',
    path: '/api/block/image/{image_spec}',
    tags: ['Rbd'],
    summary: 'Get Rbd Image Info',
  })
  .input(z.object({ image_spec: z.string(), omit_usage: z.stringbool().exactOptional() }))
  .output(
    z.array(
      z.object({
        pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
        value: z.array(z.string()).meta({ description: '' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockImageImageSpec = os
  .route({
    method: 'PUT',
    path: '/api/block/image/{image_spec}',
    tags: ['Rbd'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      image_spec: z.string(),
      configuration: z.string().exactOptional(),
      enable_mirror: z.string().exactOptional(),
      features: z.string().exactOptional(),
      force: z.boolean().default(false).exactOptional(),
      image_mirror_mode: z.string().exactOptional(),
      metadata: z.string().exactOptional(),
      mirror_mode: z.string().exactOptional(),
      name: z.string().exactOptional(),
      primary: z.string().exactOptional(),
      remove_scheduling: z.boolean().default(false).exactOptional(),
      resync: z.boolean().default(false).exactOptional(),
      schedule_interval: z.string().default('').exactOptional(),
      schedule_level: z.string().exactOptional(),
      size: z.int().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockImageImageSpec = os
  .route({
    method: 'DELETE',
    path: '/api/block/image/{image_spec}',
    tags: ['Rbd'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ image_spec: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecCopy = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/copy',
    tags: ['Rbd'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      image_spec: z.string(),
      configuration: z.string().exactOptional(),
      data_pool: z.string().exactOptional(),
      dest_image_name: z.string(),
      dest_namespace: z.string(),
      dest_pool_name: z.string(),
      features: z.string().exactOptional(),
      metadata: z.string().exactOptional(),
      obj_size: z.int().exactOptional(),
      snapshot_name: z.string().exactOptional(),
      stripe_count: z.int().exactOptional(),
      stripe_unit: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecFlatten = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/flatten',
    tags: ['Rbd'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ image_spec: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecMoveTrash = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/move_trash',
    tags: ['Rbd'],
    description:
      'Move an image to the trash.\n        Images, even ones actively in-use by clones,\n        can be moved to the trash and deleted at a later time.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ image_spec: z.string(), delay: z.int().default(0).exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecSnap = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/snap',
    tags: ['RbdSnapshot'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      image_spec: z.string(),
      mirrorImageSnapshot: z.string(),
      snapshot_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockImageImageSpecSnapSnapshotName = os
  .route({
    method: 'PUT',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}',
    tags: ['RbdSnapshot'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      image_spec: z.string(),
      snapshot_name: z.string(),
      is_protected: z.boolean().exactOptional(),
      new_snap_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockImageImageSpecSnapSnapshotName = os
  .route({
    method: 'DELETE',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}',
    tags: ['RbdSnapshot'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ image_spec: z.string(), snapshot_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecSnapSnapshotNameClone = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}/clone',
    tags: ['RbdSnapshot'],
    description: '\n        Clones a snapshot to an image\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      image_spec: z.string(),
      snapshot_name: z.string(),
      child_image_name: z.string(),
      child_namespace: z.string().exactOptional(),
      child_pool_name: z.string(),
      clone_by_snap_id: z.boolean().default(false).exactOptional(),
      configuration: z.string().exactOptional(),
      data_pool: z.string().exactOptional(),
      features: z.string().exactOptional(),
      metadata: z.string().exactOptional(),
      obj_size: z.int().exactOptional(),
      stripe_count: z.int().exactOptional(),
      stripe_unit: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecSnapSnapshotNameRollback = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}/rollback',
    tags: ['RbdSnapshot'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ image_spec: z.string(), snapshot_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolName = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}',
    tags: ['RbdMirroringPoolMode'],
    summary: 'Display Rbd Mirroring Summary',
  })
  .input(z.object({ pool_name: z.string() }))
  .output(z.object({ mirror_mode: z.string().meta({ description: 'Mirror Mode' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringPoolPoolName = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/pool/{pool_name}',
    tags: ['RbdMirroringPoolMode'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ pool_name: z.string(), mirror_mode: z.string().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockMirroringPoolPoolNameBootstrapPeer = os
  .route({
    method: 'POST',
    path: '/api/block/mirroring/pool/{pool_name}/bootstrap/peer',
    tags: ['RbdMirroringPoolBootstrap'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ pool_name: z.string(), direction: z.string(), token: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockMirroringPoolPoolNameBootstrapToken = os
  .route({
    method: 'POST',
    path: '/api/block/mirroring/pool/{pool_name}/bootstrap/token',
    tags: ['RbdMirroringPoolBootstrap'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ pool_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolNamePeer = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}/peer',
    tags: ['RbdMirroringPoolPeer'],
  })
  .input(z.object({ pool_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockMirroringPoolPoolNamePeer = os
  .route({
    method: 'POST',
    path: '/api/block/mirroring/pool/{pool_name}/peer',
    tags: ['RbdMirroringPoolPeer'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      client_id: z.string(),
      cluster_name: z.string(),
      key: z.string().exactOptional(),
      mon_host: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
  })
  .input(z.object({ pool_name: z.string(), peer_uuid: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      peer_uuid: z.string(),
      client_id: z.string().exactOptional(),
      cluster_name: z.string().exactOptional(),
      key: z.string().exactOptional(),
      mon_host: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'DELETE',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ pool_name: z.string(), peer_uuid: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringSiteName = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/site_name',
    tags: ['RbdMirroring'],
    summary: 'Display Rbd Mirroring sitename',
  })
  .output(z.object({ site_name: z.string().meta({ description: 'Site Name' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringSiteName = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/site_name',
    tags: ['RbdMirroring'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ site_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringSummary = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/summary',
    tags: ['RbdMirroringSummary'],
    summary: 'Display Rbd Mirroring Summary',
  })
  .output(
    z.object({
      content_data: z
        .object({
          daemons: z.array(z.string()).meta({ description: '' }),
          image_error: z.array(z.string()).meta({ description: '' }),
          image_ready: z.array(z.string()).meta({ description: '' }),
          image_syncing: z.array(z.string()).meta({ description: '' }),
          pools: z
            .array(
              z.object({
                health: z.string().meta({ description: 'pool health' }),
                health_color: z.string().meta({ description: '' }),
                mirror_mode: z.string().meta({ description: 'status' }),
                name: z.string().meta({ description: 'Pool name' }),
                peer_uuids: z.array(z.string()).meta({ description: '' }),
              }),
            )
            .meta({ description: 'Pools' }),
        })
        .meta({ description: '' }),
      site_name: z.string().meta({ description: 'site name' }),
      status: z.int().meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolNameImageNameSummary = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/{pool_name}/{image_name}/summary',
    tags: ['RbdMirroringSummary'],
  })
  .input(z.object({ pool_name: z.string(), image_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroup = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group',
    tags: ['RbdGroup'],
    summary: 'List all RBD groups in a pool',
  })
  .input(
    z.object({
      pool_name: z.string(),
      namespace: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        group: z.string().meta({ description: 'group name' }).exactOptional(),
        num_images: z.int().meta({ description: '' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockPoolPoolNameGroup = os
  .route({
    method: 'POST',
    path: '/api/block/pool/{pool_name}/group',
    tags: ['RbdGroup'],
    summary: 'Create a new RBD group in the specified pool',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      name: z.string().meta({ description: 'Name for the new group' }),
      namespace: z
        .string()
        .meta({
          description:
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupName = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}',
    tags: ['RbdGroup'],
    summary: 'Get details of a specific RBD group including its member images',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      namespace: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.object({
      images: z
        .array(z.object({}))
        .meta({ description: 'List of images in the group with their pool, namespace, and name' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockPoolPoolNameGroupGroupName = os
  .route({
    method: 'PUT',
    path: '/api/block/pool/{pool_name}/group/{group_name}',
    tags: ['RbdGroup'],
    summary: 'Rename an existing RBD group',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      namespace: z
        .string()
        .meta({
          description:
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        })
        .exactOptional(),
      new_name: z.string().meta({ description: 'New name for the group' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockPoolPoolNameGroupGroupName = os
  .route({
    method: 'DELETE',
    path: '/api/block/pool/{pool_name}/group/{group_name}',
    tags: ['RbdGroup'],
    summary: 'Delete an RBD group. All images must be removed from the group first.',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      namespace: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockPoolPoolNameGroupGroupNameImage = os
  .route({
    method: 'POST',
    path: '/api/block/pool/{pool_name}/group/{group_name}/image',
    tags: ['RbdGroup'],
    summary: 'Add an RBD image to a group. The image must be in the same pool and namespace.',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      image_name: z.string().meta({ description: 'Name of the image to add to the group' }),
      namespace: z
        .string()
        .meta({
          description:
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockPoolPoolNameGroupGroupNameImage = os
  .route({
    method: 'DELETE',
    path: '/api/block/pool/{pool_name}/group/{group_name}/image',
    tags: ['RbdGroup'],
    summary: 'Remove an RBD image from a group. The image itself is not deleted.',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      image_name: z.string(),
      namespace: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupNameSnap = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap',
    tags: ['RbdGroupSnapshot'],
    summary: 'List all snapshots of an RBD group',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      namespace: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        id: z.string().meta({ description: 'snapshot id' }).exactOptional(),
        name: z.string().meta({ description: 'snapshot name' }).exactOptional(),
        namespace_type: z.int().meta({ description: 'namespace type' }).exactOptional(),
        state: z.int().meta({ description: 'snapshot state' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockPoolPoolNameGroupGroupNameSnap = os
  .route({
    method: 'POST',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap',
    tags: ['RbdGroupSnapshot'],
    summary: 'Create a crash-consistent snapshot of all images in the group',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      flags: z
        .int()
        .default(0)
        .meta({ description: 'Snapshot creation flags (optional)' })
        .exactOptional(),
      namespace: z
        .string()
        .meta({
          description:
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        })
        .exactOptional(),
      snapshot_name: z.string().meta({ description: 'Name for the new snapshot' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}',
    tags: ['RbdGroupSnapshot'],
    summary: 'Get detailed information about a specific group snapshot',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      snapshot_name: z.string(),
      namespace: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ description: 'snapshot id' }),
      image_snap_name: z.string().meta({ description: 'image snapshot name' }),
      image_snaps: z.array(z.object({})).meta({ description: 'image snapshots' }),
      name: z.string().meta({ description: 'snapshot name' }),
      namespace_type: z.int().meta({ description: 'namespace type' }),
      state: z.int().meta({ description: 'snapshot state' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName = os
  .route({
    method: 'PUT',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}',
    tags: ['RbdGroupSnapshot'],
    summary: 'Rename a group snapshot',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      snapshot_name: z.string(),
      namespace: z
        .string()
        .meta({
          description:
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        })
        .exactOptional(),
      new_snap_name: z.string().meta({ description: 'New name for the snapshot' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName = os
  .route({
    method: 'DELETE',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}',
    tags: ['RbdGroupSnapshot'],
    summary: 'Delete a group snapshot. This removes the snapshot for all images in the group.',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      snapshot_name: z.string(),
      namespace: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback = os
  .route({
    method: 'POST',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}/rollback',
    tags: ['RbdGroupSnapshot'],
    summary: 'Rollback all images in the group to their state at the time of the snapshot',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      group_name: z.string(),
      snapshot_name: z.string(),
      namespace: z
        .string()
        .meta({
          description:
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameNamespace = os
  .route({ method: 'GET', path: '/api/block/pool/{pool_name}/namespace', tags: ['RbdNamespace'] })
  .input(z.object({ pool_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockPoolPoolNameNamespace = os
  .route({
    method: 'POST',
    path: '/api/block/pool/{pool_name}/namespace',
    tags: ['RbdNamespace'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ pool_name: z.string(), namespace: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockPoolPoolNameNamespaceNamespace = os
  .route({
    method: 'DELETE',
    path: '/api/block/pool/{pool_name}/namespace/{namespace}',
    tags: ['RbdNamespace'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ pool_name: z.string(), namespace: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfs = os
  .route({ method: 'GET', path: '/api/cephfs', tags: ['Cephfs'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfs = os
  .route({
    method: 'POST',
    path: '/api/cephfs',
    tags: ['Cephfs'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      data_pool: z.string().exactOptional(),
      metadata_pool: z.string().exactOptional(),
      name: z.string(),
      service_spec: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsAuth = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/auth',
    tags: ['Cephfs'],
    summary: 'Set Ceph authentication capabilities for the specified user ID in the given path',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      caps: z.string().meta({ description: 'Path and given capabilities' }),
      client_id: z.string().meta({ description: 'Cephx user ID' }),
      fs_name: z.string().meta({ description: 'File system name' }),
      root_squash: z.string().meta({ description: 'File System Identifier' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsMirror = os
  .route({
    method: 'POST',
    path: '/api/cephfs/mirror',
    tags: ['CephfsMirror'],
    summary: 'Create bootstrap peer',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      fs_name: z.string().meta({ description: 'File system name' }),
      token: z.string().meta({ description: 'Bootstrap token' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorDaemonStatus = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/daemon/status',
    tags: ['CephfsMirror'],
    summary: 'Get mirror daemon and peers information',
  })
  .output(
    z.array(
      z.object({
        daemon_id: z.int().meta({ description: 'Daemon ID' }).exactOptional(),
        filesystems: z
          .array(
            z.object({
              directory_count: z.int().meta({ description: 'Directory count' }),
              filesystem_id: z.int().meta({ description: 'Filesystem ID' }),
              name: z.string().meta({ description: 'Filesystem name' }),
              peers: z
                .array(
                  z.object({
                    remote: z
                      .object({
                        client_name: z.string().meta({ description: 'Ceph client name' }),
                        cluster_name: z.string().meta({ description: 'Remote site name' }),
                        fs_name: z.string().meta({ description: 'Remote filesystem name' }),
                      })
                      .meta({ description: 'Remote peer information' }),
                    stats: z
                      .object({
                        failure_count: z.int().meta({ description: 'Number of sync failures' }),
                        recovery_count: z.int().meta({ description: 'Number of peer recoveries' }),
                      })
                      .meta({ description: 'Peer statistics' }),
                    uuid: z.string().meta({ description: 'Peer UUID' }),
                  }),
                )
                .meta({ description: 'List of peer objects' }),
            }),
          )
          .meta({ description: 'List of filesystems on daemon' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsMirrorDirectory = os
  .route({
    method: 'POST',
    path: '/api/cephfs/mirror/directory',
    tags: ['CephfsMirror'],
    summary: 'Add a directory path for snapshot mirroring',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      fs_name: z.string().meta({ description: 'File system name' }),
      path: z.string().meta({ description: 'Directory path to mirror' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsMirrorDirectory = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/mirror/directory',
    tags: ['CephfsMirror'],
    summary: 'Remove a directory path from snapshot mirroring',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ fs_name: z.string(), path: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorDirectoryFsName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/directory/{fs_name}',
    tags: ['CephfsMirror'],
    summary: 'List snapshot mirrored directories',
  })
  .input(z.object({ fs_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsMirrorDisable = os
  .route({
    method: 'POST',
    path: '/api/cephfs/mirror/disable',
    tags: ['CephfsMirror'],
    summary: 'Disable mirroring for a filesystem',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ fs_name: z.string().meta({ description: 'File system name' }) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsMirrorEnable = os
  .route({
    method: 'POST',
    path: '/api/cephfs/mirror/enable',
    tags: ['CephfsMirror'],
    summary: 'Enable mirroring for a filesystem',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ fs_name: z.string().meta({ description: 'File system name' }) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsMirrorToken = os
  .route({
    method: 'POST',
    path: '/api/cephfs/mirror/token',
    tags: ['CephfsMirror'],
    summary: 'Create bootstrap token',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      client_name: z.string().meta({ description: "Client entity's name" }),
      fs_name: z.string().meta({ description: 'File system name' }),
      site_name: z.string().meta({ description: 'Site name' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorFsName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/{fs_name}',
    tags: ['CephfsMirror'],
    summary: 'Get peers',
  })
  .input(z.object({ fs_name: z.string() }))
  .output(
    z.array(
      z.object({
        uuid: z
          .object({
            client_name: z.string().meta({ description: 'Ceph client name' }),
            fs_name: z.string().meta({ description: 'File system name' }),
            site_name: z.string().meta({ description: 'Remote site name' }),
          })
          .meta({ description: 'Peer ID' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorFsNameCheckpoint = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/{fs_name}/checkpoint',
    tags: ['CephfsMirror'],
    summary: 'List checkpoints for a mirrored directory',
  })
  .input(z.object({ fs_name: z.string(), path: z.string() }))
  .output(
    z.object({
      checkpoints: z
        .array(
          z.object({
            created_at: z.string().meta({ description: 'Checkpoint creation time' }),
            error_msg: z.string().meta({ description: 'Checkpoint error message' }),
            snap_id: z.int().meta({ description: 'Snapshot ID' }),
            snap_name: z.string().meta({ description: 'Snapshot name' }),
            status: z.string().meta({ description: 'Checkpoint status' }),
            updated_at: z.string().meta({ description: 'Checkpoint last update time' }),
          }),
        )
        .meta({ description: 'Checkpoints for the directory' }),
      dir_root: z.string().meta({ description: 'Mirrored directory path' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsMirrorFsNameCheckpoint = os
  .route({
    method: 'POST',
    path: '/api/cephfs/mirror/{fs_name}/checkpoint',
    tags: ['CephfsMirror'],
    summary: 'Add a checkpoint for a snapshot',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      fs_name: z.string(),
      path: z.string().meta({ description: 'Mirrored directory path' }),
      snap_name: z.string().meta({ description: 'Snapshot name' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsMirrorFsNameCheckpoint = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/mirror/{fs_name}/checkpoint',
    tags: ['CephfsMirror'],
    summary: 'Remove a checkpoint from a snapshot',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ fs_name: z.string(), path: z.string(), snap_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsMirrorFsNameCheckpointNow = os
  .route({
    method: 'POST',
    path: '/api/cephfs/mirror/{fs_name}/checkpoint/now',
    tags: ['CephfsMirror'],
    summary: 'Create a checkpoint on the latest snapshot',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      fs_name: z.string(),
      path: z.string().meta({ description: 'Mirrored directory path' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorFsNameStatus = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/{fs_name}/status',
    tags: ['CephfsMirror'],
    summary: 'Get snapshot mirror sync metrics',
  })
  .input(
    z.object({
      fs_name: z.string(),
      path: z.string().exactOptional(),
      peer_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      metrics: z
        .object({
          '/dir_path': z
            .object({
              peer: z
                .object({
                  peer_uuid: z
                    .object({
                      current_syncing_snap: z
                        .object({
                          avg_read_throughput_bytes: z
                            .string()
                            .meta({ description: 'Average read throughput' }),
                          avg_write_throughput_bytes: z
                            .string()
                            .meta({ description: 'Average write throughput' }),
                          bytes: z
                            .object({
                              sync_bytes: z.string().meta({ description: 'Bytes synced so far' }),
                              sync_percent: z
                                .string()
                                .meta({ description: 'Sync completion percentage' }),
                              total_bytes: z.string().meta({ description: 'Total bytes to sync' }),
                            })
                            .meta({ description: 'Byte sync progress' }),
                          crawl: z
                            .object({
                              duration: z.string().meta({ description: 'Phase duration' }),
                              state: z
                                .string()
                                .meta({
                                  description:
                                    'Phase state, e.g. completed, in-progress, or waiting',
                                }),
                            })
                            .meta({ description: 'Directory crawl progress' }),
                          datasync_queue_wait: z
                            .object({
                              duration: z.string().meta({ description: 'Phase duration' }),
                              state: z
                                .string()
                                .meta({
                                  description:
                                    'Phase state, e.g. completed, in-progress, or waiting',
                                }),
                            })
                            .meta({ description: 'Data sync queue wait progress' }),
                          eta: z
                            .string()
                            .meta({ description: 'Estimated time remaining for the current sync' }),
                          files: z
                            .object({
                              sync_files: z.string().meta({ description: 'Files synced so far' }),
                              sync_percent: z
                                .string()
                                .meta({ description: 'Sync completion percentage' }),
                              total_files: z.string().meta({ description: 'Total files to sync' }),
                            })
                            .meta({ description: 'File sync progress' }),
                          id: z.int().meta({ description: 'Snapshot ID' }),
                          name: z.string().meta({ description: 'Snapshot name' }),
                          'sync-mode': z
                            .string()
                            .meta({ description: 'Snapshot sync mode: full or delta' }),
                        })
                        .meta({ description: 'Snapshot currently being synchronized' }),
                      failure_reason: z
                        .string()
                        .meta({ description: 'Last sync failure reason when state is failed' }),
                      last_synced_snap: z
                        .object({
                          crawl_duration: z
                            .string()
                            .meta({ description: 'Time taken to scan directory' }),
                          datasync_queue_wait_duration: z
                            .string()
                            .meta({ description: 'Time in data sync queue' }),
                          id: z.int().meta({ description: 'Snapshot ID' }),
                          name: z.string().meta({ description: 'Snapshot name' }),
                          sync_bytes: z
                            .string()
                            .meta({ description: 'Bytes synced for the snapshot' }),
                          sync_duration: z.string().meta({ description: 'Snapshot sync duration' }),
                          sync_files: z
                            .int()
                            .meta({ description: 'Number of files synced for the snapshot' }),
                          sync_time_stamp: z
                            .string()
                            .meta({
                              description: 'Wall-clock time when the snapshot sync finished',
                            }),
                        })
                        .meta({ description: 'Last successfully synchronized snapshot' }),
                      metrics_updated_at: z
                        .number()
                        .meta({ description: 'Wall-clock time when metrics were last updated' }),
                      snaps_deleted: z
                        .int()
                        .meta({ description: 'Total number of snapshots deleted on the peer' }),
                      snaps_renamed: z
                        .int()
                        .meta({ description: 'Total number of snapshots renamed on the peer' }),
                      snaps_synced: z
                        .int()
                        .meta({ description: 'Total number of snapshots synchronized' }),
                      state: z
                        .string()
                        .meta({
                          description: 'Mirror sync state: idle, syncing, stale, or failed',
                        }),
                    })
                    .meta({ description: 'Sync statistics keyed by peer UUID' }),
                })
                .meta({ description: 'Peer sync statistics for the mirrored directory' }),
            })
            .meta({ description: 'Mirror directory metrics keyed by absolute path' }),
        })
        .meta({ description: 'Snapshot mirror sync metrics grouped by mirrored directory path' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsMirrorFsNamePeerUuid = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/mirror/{fs_name}/{peer_uuid}',
    tags: ['CephfsMirror'],
    summary: 'Delete peer',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ fs_name: z.string(), peer_uuid: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsRemoveName = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/remove/{name}',
    tags: ['Cephfs'],
    summary: 'Remove CephFS Volume',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsRename = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/rename',
    tags: ['Cephfs'],
    summary: 'Rename CephFS Volume',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      name: z.string().meta({ description: 'Existing FS Name' }),
      new_name: z.string().meta({ description: 'New FS Name' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/api/cephfs/snapshot/schedule',
    tags: ['CephFSSnapshotSchedule'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      fs: z.string(),
      group: z.string().exactOptional(),
      path: z.string(),
      retention_policy: z.string().exactOptional(),
      snap_schedule: z.string(),
      start: z.string(),
      subvol: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSnapshotScheduleFs = os
  .route({
    method: 'GET',
    path: '/api/cephfs/snapshot/schedule/{fs}',
    tags: ['CephFSSnapshotSchedule'],
  })
  .input(
    z.object({
      fs: z.string(),
      path: z.string().exactOptional(),
      recursive: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSnapshotScheduleFsPath = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/snapshot/schedule/{fs}/{path}',
    tags: ['CephFSSnapshotSchedule'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      fs: z.string(),
      path: z.string(),
      group: z.string().exactOptional(),
      retention_to_add: z.string().exactOptional(),
      retention_to_remove: z.string().exactOptional(),
      subvol: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSnapshotScheduleFsPathActivate = os
  .route({
    method: 'POST',
    path: '/api/cephfs/snapshot/schedule/{fs}/{path}/activate',
    tags: ['CephFSSnapshotSchedule'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      fs: z.string(),
      path: z.string(),
      group: z.string().exactOptional(),
      schedule: z.string(),
      start: z.string(),
      subvol: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSnapshotScheduleFsPathDeactivate = os
  .route({
    method: 'POST',
    path: '/api/cephfs/snapshot/schedule/{fs}/{path}/deactivate',
    tags: ['CephFSSnapshotSchedule'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      fs: z.string(),
      path: z.string(),
      group: z.string().exactOptional(),
      schedule: z.string(),
      start: z.string(),
      subvol: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/snapshot/schedule/{fs}/{path}/delete_snapshot',
    tags: ['CephFSSnapshotSchedule'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      fs: z.string(),
      path: z.string(),
      schedule: z.string(),
      start: z.string(),
      retention_policy: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      subvol: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSubvolume = os
  .route({
    method: 'POST',
    path: '/api/cephfs/subvolume',
    tags: ['CephFSSubvolume'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ subvol_name: z.string(), vol_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSubvolumeGroup = os
  .route({
    method: 'POST',
    path: '/api/cephfs/subvolume/group',
    tags: ['CephfsSubvolumeGroup'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ group_name: z.string(), vol_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
  })
  .input(z.object({ vol_name: z.string(), info: z.stringbool().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ vol_name: z.string(), group_name: z.string(), size: z.int() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ vol_name: z.string(), group_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeGroupVolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/group/{vol_name}/info',
    tags: ['CephfsSubvolumeGroup'],
  })
  .input(z.object({ vol_name: z.string(), group_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSubvolumeSnapshot = os
  .route({
    method: 'POST',
    path: '/api/cephfs/subvolume/snapshot',
    tags: ['CephfsSubvolumeSnapshot'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      group_name: z.string().default('').exactOptional(),
      snap_name: z.string(),
      subvol_name: z.string(),
      vol_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSubvolumeSnapshotClone = os
  .route({
    method: 'POST',
    path: '/api/cephfs/subvolume/snapshot/clone',
    tags: ['CephfsSnapshotClone'],
    summary: 'Create a clone of a subvolume snapshot',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      clone_name: z.string(),
      group_name: z.string().default('').exactOptional(),
      snap_name: z.string(),
      subvol_name: z.string(),
      target_group_name: z.string().default('').exactOptional(),
      vol_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeSnapshotVolNameSubvolName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}',
    tags: ['CephfsSubvolumeSnapshot'],
  })
  .input(
    z.object({
      vol_name: z.string(),
      subvol_name: z.string(),
      group_name: z.string().exactOptional(),
      info: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsSubvolumeSnapshotVolNameSubvolName = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}',
    tags: ['CephfsSubvolumeSnapshot'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      vol_name: z.string(),
      subvol_name: z.string(),
      snap_name: z.string(),
      group_name: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}/info',
    tags: ['CephfsSubvolumeSnapshot'],
  })
  .input(
    z.object({
      vol_name: z.string(),
      subvol_name: z.string(),
      snap_name: z.string(),
      group_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolName = os
  .route({ method: 'GET', path: '/api/cephfs/subvolume/{vol_name}', tags: ['CephFSSubvolume'] })
  .input(
    z.object({
      vol_name: z.string(),
      group_name: z.string().exactOptional(),
      info: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeVolName = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/{vol_name}',
    tags: ['CephFSSubvolume'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      vol_name: z.string(),
      group_name: z.string().default('').exactOptional(),
      size: z.int(),
      subvol_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsSubvolumeVolName = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/subvolume/{vol_name}',
    tags: ['CephFSSubvolume'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      vol_name: z.string(),
      subvol_name: z.string(),
      group_name: z.string().exactOptional(),
      retain_snapshots: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameExists = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/exists',
    tags: ['CephFSSubvolume'],
  })
  .input(z.object({ vol_name: z.string(), group_name: z.string().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/info',
    tags: ['CephFSSubvolume'],
  })
  .input(
    z.object({
      vol_name: z.string(),
      subvol_name: z.string(),
      group_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameSnapshotVisibility = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/snapshot-visibility',
    tags: ['CephFSSubvolume'],
  })
  .input(
    z.object({
      vol_name: z.string(),
      subvol_name: z.string(),
      group_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeVolNameSnapshotVisibility = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/{vol_name}/snapshot-visibility',
    tags: ['CephFSSubvolume'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      vol_name: z.string(),
      group_name: z.string().default('').exactOptional(),
      subvol_name: z.string(),
      value: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsId = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}', tags: ['Cephfs'] })
  .input(z.object({ fs_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsFsIdClientClientId = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/{fs_id}/client/{client_id}',
    tags: ['Cephfs'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ fs_id: z.string(), client_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdClients = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}/clients', tags: ['Cephfs'] })
  .input(z.object({ fs_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdGetRootDirectory = os
  .route({
    method: 'GET',
    path: '/api/cephfs/{fs_id}/get_root_directory',
    tags: ['Cephfs'],
    description:
      "\n        The root directory that can't be fetched using ls_dir (api).\n        :param fs_id: The filesystem identifier.\n        :return: The root directory\n        :rtype: dict\n        ",
  })
  .input(z.object({ fs_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdLsDir = os
  .route({
    method: 'GET',
    path: '/api/cephfs/{fs_id}/ls_dir',
    tags: ['Cephfs'],
    description:
      "\n        List directories of specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path where to start listing the directory content.\n        Defaults to '/' if not set.\n        :type path: str | bytes\n        :param depth: The number of steps to go down the directory tree.\n        :type depth: int | str\n        :return: The names of the directories below the specified path.\n        :rtype: list\n        ",
  })
  .input(
    z.object({
      fs_id: z.string(),
      path: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      depth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdMdsCounters = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}/mds_counters', tags: ['Cephfs'] })
  .input(
    z.object({
      fs_id: z.string(),
      counters: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdQuota = os
  .route({
    method: 'GET',
    path: '/api/cephfs/{fs_id}/quota',
    tags: ['Cephfs'],
    summary: 'Get Cephfs Quotas of the specified path',
    description:
      "\n        Get the quotas of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :return: Returns a dictionary containing 'max_bytes'\n        and 'max_files'.\n        :rtype: dict\n        ",
  })
  .input(z.object({ fs_id: z.string(), path: z.string() }))
  .output(
    z.object({
      max_bytes: z.int().meta({ description: '' }),
      max_files: z.int().meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsFsIdQuota = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/{fs_id}/quota',
    tags: ['Cephfs'],
    description:
      '\n        Set the quotas of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :param max_bytes: The byte limit.\n        :param max_files: The file limit.\n        ',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      fs_id: z.string(),
      max_bytes: z.string().exactOptional(),
      max_files: z.string().exactOptional(),
      path: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsFsIdRenamePath = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/{fs_id}/rename-path',
    tags: ['Cephfs'],
    description:
      '\n        Rename a file or directory.\n        :param fs_id: The filesystem identifier.\n        :param src_path: The path to the existing file or directory.\n        :param dst_path: The new name of the file or directory.\n        ',
    successDescription: 'Resource updated.',
  })
  .input(z.object({ fs_id: z.string(), dst_path: z.string(), src_path: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsFsIdSnapshot = os
  .route({
    method: 'POST',
    path: '/api/cephfs/{fs_id}/snapshot',
    tags: ['Cephfs'],
    description:
      '\n        Create a snapshot.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        :param name: The name of the snapshot. If not specified, a name using the\n        current time in RFC3339 UTC format will be generated.\n        :return: The name of the snapshot.\n        :rtype: str\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ fs_id: z.string(), name: z.string().exactOptional(), path: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsFsIdSnapshot = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/{fs_id}/snapshot',
    tags: ['Cephfs'],
    description:
      '\n        Remove a snapshot.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        :param name: The name of the snapshot.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ fs_id: z.string(), path: z.string(), name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdStatfs = os
  .route({
    method: 'GET',
    path: '/api/cephfs/{fs_id}/statfs',
    tags: ['Cephfs'],
    summary: 'Get Cephfs statfs of the specified path',
    description:
      "\n        Get the statfs of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :return: Returns a dictionary containing 'bytes',\n        'files' and 'subdirs'.\n        :rtype: dict\n        ",
  })
  .input(z.object({ fs_id: z.string(), path: z.string() }))
  .output(
    z.object({
      bytes: z.int().meta({ description: '' }),
      files: z.int().meta({ description: '' }),
      subdirs: z.int().meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsFsIdTree = os
  .route({
    method: 'POST',
    path: '/api/cephfs/{fs_id}/tree',
    tags: ['Cephfs'],
    description:
      '\n        Create a directory.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ fs_id: z.string(), path: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsFsIdTree = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/{fs_id}/tree',
    tags: ['Cephfs'],
    description:
      '\n        Remove a directory.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ fs_id: z.string(), path: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsFsIdUnlink = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/{fs_id}/unlink',
    tags: ['Cephfs'],
    description:
      '\n        Removes a file, link, or symbolic link.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the file or link to unlink.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ fs_id: z.string(), path: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsFsIdWriteToFile = os
  .route({
    method: 'POST',
    path: '/api/cephfs/{fs_id}/write_to_file',
    tags: ['Cephfs'],
    description:
      '\n        Write some data to the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the file to write.\n        :param buf: The str to write to the buf.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ fs_id: z.string(), buf: z.string(), path: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCluster = os
  .route({
    method: 'GET',
    path: '/api/cluster',
    tags: ['Cluster'],
    summary: 'Get the cluster status',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCluster = os
  .route({
    method: 'PUT',
    path: '/api/cluster',
    tags: ['Cluster'],
    summary: 'Update the cluster status',
    successDescription: 'Resource updated.',
  })
  .input(z.object({ status: z.string().meta({ description: 'Cluster Status' }) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUpgrade = os
  .route({
    method: 'GET',
    path: '/api/cluster/upgrade',
    tags: ['Upgrade'],
    summary: 'Get the available versions to upgrade',
  })
  .input(
    z.object({
      tags: z.stringbool().exactOptional(),
      image: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      show_all_versions: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradePause = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/pause',
    tags: ['Upgrade'],
    summary: 'Pause the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradeResume = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/resume',
    tags: ['Upgrade'],
    summary: 'Resume the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClusterUpgradeStart = os
  .route({
    method: 'POST',
    path: '/api/cluster/upgrade/start',
    tags: ['Upgrade'],
    summary: 'Start the cluster upgrade',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      daemon_types: z.string().exactOptional(),
      host_placement: z.string().exactOptional(),
      image: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      services: z.string().exactOptional(),
      version: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUpgradeStatus = os
  .route({
    method: 'GET',
    path: '/api/cluster/upgrade/status',
    tags: ['Upgrade'],
    summary: 'Get the cluster upgrade status',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradeStop = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/stop',
    tags: ['Upgrade'],
    summary: 'Stop the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUser = os
  .route({
    method: 'GET',
    path: '/api/cluster/user',
    tags: ['Cluster'],
    summary: 'Get list of ceph users',
    description: '\n        Get list of ceph users and its associated data\n        ',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClusterUser = os
  .route({
    method: 'POST',
    path: '/api/cluster/user',
    tags: ['Cluster'],
    summary: 'Create Ceph User',
    description: '\n        Add a Ceph user, with its defined capabilities.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      capabilities: z
        .array(
          z.object({
            cap: z.string().meta({ description: 'Capability to add; eg. allow *' }),
            entity: z.string().meta({ description: 'Entity to add' }),
          }),
        )
        .meta({ description: 'List of capabilities to add to user_entity' })
        .exactOptional(),
      import_data: z.string().default('').exactOptional(),
      user_entity: z.string().default('').meta({ description: 'Entity to add' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUser = os
  .route({
    method: 'PUT',
    path: '/api/cluster/user',
    tags: ['Cluster'],
    summary: 'Edit Ceph User Capabilities',
    description:
      '\n        Change the ceph user capabilities.\n        Setting new capabilities will overwrite current ones.\n        ',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      capabilities: z
        .array(
          z.object({
            cap: z.string().meta({ description: 'Capability to edit; eg. allow *' }),
            entity: z.string().meta({ description: 'Entity to edit' }),
          }),
        )
        .meta({ description: 'List of updated capabilities to user_entity' })
        .exactOptional(),
      user_entity: z.string().default('').meta({ description: 'Entity to edit' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClusterUserExport = os
  .route({
    method: 'POST',
    path: '/api/cluster/user/export',
    tags: ['Cluster'],
    summary: 'Export Ceph Users',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({ entities: z.array(z.string()).meta({ description: 'List of entities to export' }) }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiClusterUserUserEntities = os
  .route({
    method: 'DELETE',
    path: '/api/cluster/user/{user_entities}',
    tags: ['Cluster'],
    summary: 'Delete one or more Ceph Users',
    description:
      '\n        Delete one or more ceph users and their defined capabilities.\n        user_entities: comma-separated string of users to delete\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ user_entities: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConf = os
  .route({ method: 'GET', path: '/api/cluster_conf', tags: ['ClusterConfiguration'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClusterConf = os
  .route({
    method: 'POST',
    path: '/api/cluster_conf',
    tags: ['ClusterConfiguration'],
    summary: 'Create/Update Cluster Configuration',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      force_update: z
        .boolean()
        .meta({ description: 'Force update the config option' })
        .exactOptional(),
      name: z.string().meta({ description: 'Config option name' }),
      value: z
        .array(
          z.object({
            section: z
              .string()
              .meta({ description: 'Section/Client where config needs to be updated' }),
            value: z.string().meta({ description: 'Value of the config option' }),
          }),
        )
        .meta({ description: 'Section and Value of the config option' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterConf = os
  .route({
    method: 'PUT',
    path: '/api/cluster_conf',
    tags: ['ClusterConfiguration'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ options: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConfFilter = os
  .route({
    method: 'GET',
    path: '/api/cluster_conf/filter',
    tags: ['ClusterConfiguration'],
    summary: 'Get Cluster Configuration by name',
  })
  .input(
    z.object({
      names: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        can_update_at_runtime: z
          .boolean()
          .meta({ description: 'Check if can update at runtime' })
          .exactOptional(),
        daemon_default: z
          .string()
          .meta({ description: 'Daemon specific default value' })
          .exactOptional(),
        default: z
          .string()
          .meta({ description: 'Default value for the config option' })
          .exactOptional(),
        desc: z.string().meta({ description: 'Description of the configuration' }).exactOptional(),
        enum_values: z
          .array(z.string())
          .meta({ description: 'List of enums allowed' })
          .exactOptional(),
        flags: z
          .array(z.string())
          .meta({ description: 'List of flags associated' })
          .exactOptional(),
        level: z.string().meta({ description: 'Config option level' }).exactOptional(),
        long_desc: z.string().meta({ description: 'Elaborated description' }).exactOptional(),
        max: z.string().meta({ description: 'Maximum value' }).exactOptional(),
        min: z.string().meta({ description: 'Minimum value' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the config option' }).exactOptional(),
        see_also: z
          .array(z.string())
          .meta({ description: 'Related config options' })
          .exactOptional(),
        services: z
          .array(z.string())
          .meta({ description: 'Services associated with the config option' })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags associated with the cluster' })
          .exactOptional(),
        type: z.string().meta({ description: 'Config option type' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConfName = os
  .route({ method: 'GET', path: '/api/cluster_conf/{name}', tags: ['ClusterConfiguration'] })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiClusterConfName = os
  .route({
    method: 'DELETE',
    path: '/api/cluster_conf/{name}',
    tags: ['ClusterConfiguration'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ name: z.string(), section: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCrushRule = os
  .route({
    method: 'GET',
    path: '/api/crush_rule',
    tags: ['CrushRule'],
    summary: 'List Crush Rule Configuration',
  })
  .output(
    z.object({
      max_size: z.int().meta({ description: 'Maximum size of Rule' }),
      min_size: z.int().meta({ description: 'Minimum size of Rule' }),
      rule_id: z.int().meta({ description: 'Rule ID' }),
      rule_name: z.string().meta({ description: 'Rule Name' }),
      ruleset: z.int().meta({ description: 'RuleSet related to the rule' }),
      steps: z.array(z.object({})).meta({ description: 'Steps included in the rule' }),
      type: z.int().meta({ description: 'Type of Rule' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCrushRule = os
  .route({
    method: 'POST',
    path: '/api/crush_rule',
    tags: ['CrushRule'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      device_class: z.string().exactOptional(),
      failure_domain: z.string(),
      name: z.string(),
      pool_type: z.string().default('replication').exactOptional(),
      profile: z.string().exactOptional(),
      root: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCrushRuleName = os
  .route({ method: 'GET', path: '/api/crush_rule/{name}', tags: ['CrushRule'] })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCrushRuleName = os
  .route({
    method: 'DELETE',
    path: '/api/crush_rule/{name}',
    tags: ['CrushRule'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDaemon = os
  .route({
    method: 'GET',
    path: '/api/daemon',
    tags: ['Daemon'],
    description:
      'List all daemons in the cluster. Also filter by the daemon types specified\n\n        :param daemon_types: List of daemon types to filter by.\n        :return: Returns list of daemons.\n        :rtype: list\n        ',
  })
  .input(
    z.object({
      daemon_types: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDaemonDaemonName = os
  .route({
    method: 'PUT',
    path: '/api/daemon/{daemon_name}',
    tags: ['Daemon'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      daemon_name: z.string(),
      action: z.string().default('').exactOptional(),
      container_image: z.string().exactOptional(),
      force: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiErasureCodeProfile = os
  .route({
    method: 'GET',
    path: '/api/erasure_code_profile',
    tags: ['ErasureCodeProfile'],
    summary: 'List Erasure Code Profile Information',
  })
  .output(
    z.array(
      z.object({
        'crush-failure-domain': z.string().meta({ description: '' }).exactOptional(),
        k: z.int().meta({ description: 'Number of data chunks' }).exactOptional(),
        m: z.int().meta({ description: 'Number of coding chunks' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the profile' }).exactOptional(),
        plugin: z.string().meta({ description: 'Plugin Info' }).exactOptional(),
        technique: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiErasureCodeProfile = os
  .route({
    method: 'POST',
    path: '/api/erasure_code_profile',
    tags: ['ErasureCodeProfile'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiErasureCodeProfileName = os
  .route({ method: 'GET', path: '/api/erasure_code_profile/{name}', tags: ['ErasureCodeProfile'] })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiErasureCodeProfileName = os
  .route({
    method: 'DELETE',
    path: '/api/erasure_code_profile/{name}',
    tags: ['ErasureCodeProfile'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeatureToggles = os
  .route({
    method: 'GET',
    path: '/api/feature_toggles',
    tags: ['FeatureTogglesEndpoint'],
    summary: 'Get List Of Features',
  })
  .output(
    z.object({
      cephfs: z.boolean().meta({ description: '' }),
      iscsi: z.boolean().meta({ description: '' }),
      mirroring: z.boolean().meta({ description: '' }),
      nfs: z.boolean().meta({ description: '' }),
      rbd: z.boolean().meta({ description: '' }),
      rgw: z.boolean().meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeedback = os
  .route({
    method: 'GET',
    path: '/api/feedback',
    tags: ['Report'],
    description: '\n        List all issues details.\n        ',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFeedback = os
  .route({
    method: 'POST',
    path: '/api/feedback',
    tags: ['Report'],
    description:
      '\n        Create an issue.\n        :param project: The affected ceph component.\n        :param tracker: The tracker type.\n        :param subject: The title of the issue.\n        :param description: The description of the issue.\n        :param api_key: Ceph tracker api key.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      description: z.string(),
      project: z.string(),
      subject: z.string(),
      tracker: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeedbackApiKey = os
  .route({
    method: 'GET',
    path: '/api/feedback/api_key',
    tags: ['Report'],
    description: '\n        Returns Ceph tracker API key.\n        ',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFeedbackApiKey = os
  .route({
    method: 'POST',
    path: '/api/feedback/api_key',
    tags: ['Report'],
    description:
      '\n        Sets Ceph tracker API key.\n        :param api_key: The Ceph tracker API key.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ api_key: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiFeedbackApiKey = os
  .route({
    method: 'DELETE',
    path: '/api/feedback/api_key',
    tags: ['Report'],
    description: '\n        Deletes Ceph tracker API key.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGrafanaDashboards = os
  .route({
    method: 'POST',
    path: '/api/grafana/dashboards',
    tags: ['Grafana'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrafanaUrl = os
  .route({
    method: 'GET',
    path: '/api/grafana/url',
    tags: ['Grafana'],
    summary: 'List Grafana URL Instance',
  })
  .output(z.object({ instance: z.string().meta({ description: 'grafana instance' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrafanaValidationParams = os
  .route({ method: 'GET', path: '/api/grafana/validation/{params}', tags: ['Grafana'] })
  .input(z.object({ params: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareCompression = os
  .route({
    method: 'GET',
    path: '/api/hardware/compression',
    tags: ['Hardware'],
    summary: 'Retrieve cluster-wide FCM hardware compression statistics',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareHosts = os
  .route({
    method: 'GET',
    path: '/api/hardware/hosts',
    tags: ['Hardware'],
    summary: 'List the hardware of all hosts with node-proxy data, paginated.',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        compression: z
          .object({
            compression_ratio: z.number().meta({ description: 'Logical / physical bytes used' }),
            efficiency_percent: z.number().meta({ description: 'Space saved, in percent' }),
            fcm_drive_count: z.int().meta({ description: 'Number of FCM drives' }),
            log_util_percent: z.number().meta({ description: 'Logical space used, in percent' }),
            phy_util_percent: z.number().meta({ description: 'Physical space used, in percent' }),
            savings_bytes: z.int().meta({ description: 'Logical minus physical bytes used' }),
          })
          .meta({
            description:
              'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
          })
          .exactOptional(),
        firmware: z
          .array(z.object({}))
          .meta({ description: 'Installed firmware: name -> version' })
          .exactOptional(),
        health: z
          .string()
          .meta({ description: 'Worst health of the categories that have components' })
          .exactOptional(),
        hostname: z.string().meta({ description: 'Host name' }).exactOptional(),
        sn: z.string().meta({ description: 'Serial number' }).exactOptional(),
        status: z
          .object({
            fans: z
              .object({
                components: z
                  .array(
                    z.object({
                      chassis_id: z.string().meta({ description: 'Chassis id' }),
                      health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                      id: z.string().meta({ description: 'Component id' }),
                      state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  )
                  .meta({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                critical: z.int().meta({ description: 'Components with health Critical' }),
                health: z
                  .string()
                  .meta({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                ok: z.int().meta({ description: 'Components with health OK' }),
                total: z.int().meta({ description: 'Number of components' }),
                unknown: z.int().meta({ description: 'Components whose health is not reported' }),
                warning: z.int().meta({ description: 'Components with health Warning' }),
              })
              .meta({ description: 'fans components' }),
            memory: z
              .object({
                components: z
                  .array(
                    z.object({
                      chassis_id: z.string().meta({ description: 'Chassis id' }),
                      health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                      id: z.string().meta({ description: 'Component id' }),
                      state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  )
                  .meta({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                critical: z.int().meta({ description: 'Components with health Critical' }),
                health: z
                  .string()
                  .meta({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                ok: z.int().meta({ description: 'Components with health OK' }),
                total: z.int().meta({ description: 'Number of components' }),
                unknown: z.int().meta({ description: 'Components whose health is not reported' }),
                warning: z.int().meta({ description: 'Components with health Warning' }),
              })
              .meta({ description: 'memory components' }),
            network: z
              .object({
                components: z
                  .array(
                    z.object({
                      chassis_id: z.string().meta({ description: 'Chassis id' }),
                      health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                      id: z.string().meta({ description: 'Component id' }),
                      state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  )
                  .meta({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                critical: z.int().meta({ description: 'Components with health Critical' }),
                health: z
                  .string()
                  .meta({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                ok: z.int().meta({ description: 'Components with health OK' }),
                total: z.int().meta({ description: 'Number of components' }),
                unknown: z.int().meta({ description: 'Components whose health is not reported' }),
                warning: z.int().meta({ description: 'Components with health Warning' }),
              })
              .meta({ description: 'network components' }),
            power: z
              .object({
                components: z
                  .array(
                    z.object({
                      chassis_id: z.string().meta({ description: 'Chassis id' }),
                      health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                      id: z.string().meta({ description: 'Component id' }),
                      state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  )
                  .meta({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                critical: z.int().meta({ description: 'Components with health Critical' }),
                health: z
                  .string()
                  .meta({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                ok: z.int().meta({ description: 'Components with health OK' }),
                total: z.int().meta({ description: 'Number of components' }),
                unknown: z.int().meta({ description: 'Components whose health is not reported' }),
                warning: z.int().meta({ description: 'Components with health Warning' }),
              })
              .meta({ description: 'power components' }),
            processors: z
              .object({
                components: z
                  .array(
                    z.object({
                      chassis_id: z.string().meta({ description: 'Chassis id' }),
                      health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                      id: z.string().meta({ description: 'Component id' }),
                      state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  )
                  .meta({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                critical: z.int().meta({ description: 'Components with health Critical' }),
                health: z
                  .string()
                  .meta({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                ok: z.int().meta({ description: 'Components with health OK' }),
                total: z.int().meta({ description: 'Number of components' }),
                unknown: z.int().meta({ description: 'Components whose health is not reported' }),
                warning: z.int().meta({ description: 'Components with health Warning' }),
              })
              .meta({ description: 'processors components' }),
            storage: z
              .object({
                components: z
                  .array(
                    z.object({
                      chassis_id: z.string().meta({ description: 'Chassis id' }),
                      health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                      id: z.string().meta({ description: 'Component id' }),
                      state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  )
                  .meta({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                critical: z.int().meta({ description: 'Components with health Critical' }),
                health: z
                  .string()
                  .meta({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                ok: z.int().meta({ description: 'Components with health OK' }),
                total: z.int().meta({ description: 'Number of components' }),
                unknown: z.int().meta({ description: 'Components whose health is not reported' }),
                warning: z.int().meta({ description: 'Components with health Warning' }),
              })
              .meta({ description: 'storage components' }),
            temperatures: z
              .object({
                components: z
                  .array(
                    z.object({
                      chassis_id: z.string().meta({ description: 'Chassis id' }),
                      health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                      id: z.string().meta({ description: 'Component id' }),
                      state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  )
                  .meta({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                critical: z.int().meta({ description: 'Components with health Critical' }),
                health: z
                  .string()
                  .meta({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                ok: z.int().meta({ description: 'Components with health OK' }),
                total: z.int().meta({ description: 'Number of components' }),
                unknown: z.int().meta({ description: 'Components whose health is not reported' }),
                warning: z.int().meta({ description: 'Components with health Warning' }),
              })
              .meta({ description: 'temperatures components' }),
          })
          .meta({ description: 'Hardware per category' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareHostsHostname = os
  .route({
    method: 'GET',
    path: '/api/hardware/hosts/{hostname}',
    tags: ['Hardware'],
    summary: 'Get the hardware of a single host, with per-component data for all categories.',
  })
  .input(z.object({ hostname: z.string() }))
  .output(
    z.object({
      compression: z
        .object({
          compression_ratio: z.number().meta({ description: 'Logical / physical bytes used' }),
          efficiency_percent: z.number().meta({ description: 'Space saved, in percent' }),
          fcm_drive_count: z.int().meta({ description: 'Number of FCM drives' }),
          log_util_percent: z.number().meta({ description: 'Logical space used, in percent' }),
          phy_util_percent: z.number().meta({ description: 'Physical space used, in percent' }),
          savings_bytes: z.int().meta({ description: 'Logical minus physical bytes used' }),
        })
        .meta({
          description:
            'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
        }),
      firmware: z.array(z.object({})).meta({ description: 'Installed firmware: name -> version' }),
      health: z
        .string()
        .meta({ description: 'Worst health of the categories that have components' }),
      hostname: z.string().meta({ description: 'Host name' }),
      sn: z.string().meta({ description: 'Serial number' }),
      status: z
        .object({
          fans: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'fans components' }),
          memory: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'memory components' }),
          network: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'network components' }),
          power: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'power components' }),
          processors: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'processors components' }),
          storage: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'storage components' }),
          temperatures: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'temperatures components' }),
        })
        .meta({ description: 'Hardware per category' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareSummary = os
  .route({
    method: 'GET',
    path: '/api/hardware/summary',
    tags: ['Hardware'],
    summary: 'Retrieve a summary of the hardware health status',
    description:
      '\n        Get the health status of as many hardware categories, or all of them if none is given\n        :param categories: The hardware type, all of them by default\n        :param hostname: The host to retrieve from, all of them by default\n        ',
  })
  .input(
    z.object({
      categories: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      hostname: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthFull = os
  .route({
    method: 'GET',
    path: '/api/health/full',
    tags: ['Health'],
    summary: "Get Cluster's detailed health report",
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetClusterCapacity = os
  .route({ method: 'GET', path: '/api/health/get_cluster_capacity', tags: ['Health'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetClusterFsid = os
  .route({ method: 'GET', path: '/api/health/get_cluster_fsid', tags: ['Health'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetTelemetryStatus = os
  .route({ method: 'GET', path: '/api/health/get_telemetry_status', tags: ['Health'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthMinimal = os
  .route({
    method: 'GET',
    path: '/api/health/minimal',
    tags: ['Health'],
    summary: "Get Cluster's health report with lesser details",
  })
  .output(
    z.object({
      client_perf: z
        .object({
          read_bytes_sec: z.int().meta({ description: '' }),
          read_op_per_sec: z.int().meta({ description: '' }),
          recovering_bytes_per_sec: z.int().meta({ description: '' }),
          write_bytes_sec: z.int().meta({ description: '' }),
          write_op_per_sec: z.int().meta({ description: '' }),
        })
        .meta({ description: '' }),
      df: z
        .object({
          stats: z
            .object({
              total_avail_bytes: z.int().meta({ description: '' }),
              total_bytes: z.int().meta({ description: '' }),
              total_used_raw_bytes: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
        })
        .meta({ description: '' }),
      fs_map: z
        .object({
          filesystems: z
            .array(
              z.object({
                mdsmap: z
                  .object({
                    balancer: z.string().meta({ description: '' }),
                    btime: z.string().meta({ description: '' }),
                    compat: z
                      .object({
                        compat: z.string().meta({ description: '' }),
                        incompat: z.string().meta({ description: '' }),
                        ro_compat: z.string().meta({ description: '' }),
                      })
                      .meta({ description: '' }),
                    created: z.string().meta({ description: '' }),
                    damaged: z.array(z.int()).meta({ description: '' }),
                    data_pools: z.array(z.int()).meta({ description: '' }),
                    enabled: z.boolean().meta({ description: '' }),
                    epoch: z.int().meta({ description: '' }),
                    ever_allowed_features: z.int().meta({ description: '' }),
                    explicitly_allowed_features: z.int().meta({ description: '' }),
                    failed: z.array(z.int()).meta({ description: '' }),
                    flags: z.int().meta({ description: '' }),
                    fs_name: z.string().meta({ description: '' }),
                    in: z.array(z.int()).meta({ description: '' }),
                    info: z.string().meta({ description: '' }),
                    last_failure: z.int().meta({ description: '' }),
                    last_failure_osd_epoch: z.int().meta({ description: '' }),
                    max_file_size: z.int().meta({ description: '' }),
                    max_mds: z.int().meta({ description: '' }),
                    metadata_pool: z.int().meta({ description: '' }),
                    modified: z.string().meta({ description: '' }),
                    required_client_features: z.string().meta({ description: '' }),
                    root: z.int().meta({ description: '' }),
                    session_autoclose: z.int().meta({ description: '' }),
                    session_timeout: z.int().meta({ description: '' }),
                    standby_count_wanted: z.int().meta({ description: '' }),
                    stopped: z.array(z.int()).meta({ description: '' }),
                    tableserver: z.int().meta({ description: '' }),
                    up: z.string().meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                standbys: z.string().meta({ description: '' }),
              }),
            )
            .meta({ description: '' }),
        })
        .meta({ description: '' }),
      health: z
        .object({
          checks: z.string().meta({ description: '' }),
          mutes: z.string().meta({ description: '' }),
          status: z.string().meta({ description: '' }),
        })
        .meta({ description: '' }),
      hosts: z.int().meta({ description: '' }),
      iscsi_daemons: z
        .object({ down: z.int().meta({ description: '' }), up: z.int().meta({ description: '' }) })
        .meta({ description: '' }),
      mgr_map: z
        .object({
          active_name: z.string().meta({ description: '' }),
          standbys: z.string().meta({ description: '' }),
        })
        .meta({ description: '' }),
      mon_status: z
        .object({
          monmap: z
            .object({ mons: z.string().meta({ description: '' }) })
            .meta({ description: '' }),
          quorum: z.array(z.int()).meta({ description: '' }),
        })
        .meta({ description: '' }),
      osd_map: z
        .object({
          osds: z
            .array(
              z.object({
                in: z.int().meta({ description: '' }),
                up: z.int().meta({ description: '' }),
              }),
            )
            .meta({ description: '' }),
        })
        .meta({ description: '' }),
      pg_info: z
        .object({
          object_stats: z
            .object({
              num_object_copies: z.int().meta({ description: '' }),
              num_objects: z.int().meta({ description: '' }),
              num_objects_degraded: z.int().meta({ description: '' }),
              num_objects_misplaced: z.int().meta({ description: '' }),
              num_objects_unfound: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
          pgs_per_osd: z.int().meta({ description: '' }),
          statuses: z.string().meta({ description: '' }),
        })
        .meta({ description: '' }),
      pools: z.string().meta({ description: '' }),
      rgw: z.int().meta({ description: '' }),
      scrub_status: z.string().meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthSnapshot = os
  .route({
    method: 'GET',
    path: '/api/health/snapshot',
    tags: ['Health'],
    summary:
      'Get a quick overview of cluster health at a moment, analogous to the ceph status command in CLI.',
  })
  .output(
    z.object({
      fsid: z.string().meta({ description: 'Cluster filesystem ID' }),
      fsmap: z
        .object({
          num_active: z.int().meta({ description: 'Number of active mds' }),
          num_standbys: z.int().meta({ description: 'Standby MDS count' }),
        })
        .meta({ description: 'Filesystem map details' }),
      health: z
        .object({
          checks: z
            .object({
              '<check_name>': z
                .object({
                  muted: z.boolean().meta({ description: 'Whether the check is muted' }),
                  severity: z.string().meta({ description: 'Health severity level' }),
                  summary: z
                    .object({
                      count: z.int().meta({ description: 'Occurrence count' }),
                      message: z.string().meta({ description: 'Human-readable summary' }),
                    })
                    .meta({ description: 'Summary details' }),
                })
                .meta({ description: 'Individual health check object' }),
            })
            .meta({ description: 'Health checks keyed by name' }),
          mutes: z.array(z.string()).meta({ description: 'List of muted check names' }),
          status: z.string().meta({ description: 'Overall health status' }),
        })
        .meta({ description: 'Cluster health overview' }),
      mgrmap: z
        .object({
          num_active: z.int().meta({ description: 'Number of active managers' }),
          num_standbys: z.int().meta({ description: 'Standby manager count' }),
        })
        .meta({ description: 'Manager map details' }),
      monmap: z
        .object({
          num_mons: z.int().meta({ description: 'Number of monitors' }),
          quorum: z.array(z.int()).meta({ description: 'List of monitors in quorum' }),
        })
        .meta({ description: 'Monitor map details' }),
      num_hosts: z.int().meta({ description: 'Count of hosts' }),
      num_hosts_available: z.int().meta({ description: 'Count of available hosts' }),
      num_iscsi_gateways: z
        .object({
          down: z.int().meta({ description: 'Count of iSCSI gateways not running' }),
          up: z.int().meta({ description: 'Count of iSCSI gateways running' }),
        })
        .meta({ description: 'Iscsi gateways status' }),
      num_rgw_gateways: z.int().meta({ description: 'Count of RGW gateway daemons running' }),
      osdmap: z
        .object({
          in: z.int().meta({ description: 'Number of OSDs in' }),
          num_osds: z.int().meta({ description: 'Total OSD count' }),
          up: z.int().meta({ description: 'Number of OSDs up' }),
        })
        .meta({ description: 'OSD map details' }),
      pgmap: z
        .object({
          bytes_total: z.int().meta({ description: 'Total capacity in bytes' }),
          bytes_used: z.int().meta({ description: 'Used capacity in bytes' }),
          num_pgs: z.int().meta({ description: 'Total PG count' }),
          num_pools: z.int().meta({ description: 'Number of pools' }),
          pgs_by_state: z
            .array(
              z.object({
                count: z.int().meta({ description: 'Count of PGs in this state' }),
                state_name: z.string().meta({ description: 'Placement group state' }),
              }),
            )
            .meta({ description: 'List of PG counts by state' }),
          recovering_bytes_per_sec: z.int().meta({ description: 'Total recovery in bytes' }),
        })
        .meta({ description: 'Placement group map details' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHost = os
  .route({ method: 'GET', path: '/api/host', tags: ['Host'], summary: 'List Host Specifications' })
  .input(
    z.object({
      sources: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      facts: z.stringbool().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      include_service_instances: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      addr: z.string().meta({ description: 'Host address' }),
      ceph_version: z.string().meta({ description: 'Ceph version' }),
      hostname: z.string().meta({ description: 'Hostname' }),
      labels: z.array(z.string()).meta({ description: 'Labels related to the host' }),
      service_instances: z
        .array(
          z.object({
            count: z.int().meta({ description: 'Number of instances of the service' }),
            type: z.string().meta({ description: 'type of service' }),
          }),
        )
        .meta({ description: 'Service instances related to the host' }),
      service_type: z.string().meta({ description: '' }),
      services: z
        .array(
          z.object({
            id: z.string().meta({ description: 'Service Id' }),
            type: z.string().meta({ description: 'type of service' }),
          }),
        )
        .meta({ description: 'Services related to the host' }),
      sources: z
        .object({
          ceph: z.boolean().meta({ description: '' }),
          orchestrator: z.boolean().meta({ description: '' }),
        })
        .meta({ description: 'Host Sources' }),
      status: z.string().meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiHost = os
  .route({
    method: 'POST',
    path: '/api/host',
    tags: ['Host'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      addr: z.string().meta({ description: 'Network Address' }).exactOptional(),
      hostname: z.string().meta({ description: 'Hostname' }),
      labels: z.array(z.string()).meta({ description: 'Host Labels' }).exactOptional(),
      status: z.string().meta({ description: 'Host Status' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostname = os
  .route({
    method: 'GET',
    path: '/api/host/{hostname}',
    tags: ['Host'],
    description:
      '\n        Get the specified host.\n        :raises: cherrypy.HTTPError: If host not found.\n        ',
  })
  .input(z.object({ hostname: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiHostHostname = os
  .route({
    method: 'PUT',
    path: '/api/host/{hostname}',
    tags: ['Host'],
    description:
      '\n        Update the specified host.\n        Note, this is only supported when Ceph Orchestrator is enabled.\n        :param hostname: The name of the host to be processed.\n        :param update_labels: To update the labels.\n        :param labels: List of labels.\n        :param maintenance: Enter/Exit maintenance mode.\n        :param force: Force enter maintenance mode.\n        :param drain: Drain host\n        ',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      hostname: z.string(),
      drain: z.boolean().default(false).meta({ description: 'Drain Host' }).exactOptional(),
      force: z
        .boolean()
        .default(false)
        .meta({ description: 'Force Enter Maintenance' })
        .exactOptional(),
      labels: z.array(z.string()).meta({ description: 'Host Labels' }).exactOptional(),
      maintenance: z
        .boolean()
        .default(false)
        .meta({ description: 'Enter/Exit Maintenance' })
        .exactOptional(),
      update_labels: z
        .boolean()
        .default(false)
        .meta({ description: 'Update Labels' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiHostHostname = os
  .route({
    method: 'DELETE',
    path: '/api/host/{hostname}',
    tags: ['Host'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ hostname: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameDaemons = os
  .route({ method: 'GET', path: '/api/host/{hostname}/daemons', tags: ['Host'] })
  .input(z.object({ hostname: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameDevices = os
  .route({ method: 'GET', path: '/api/host/{hostname}/devices', tags: ['Host'] })
  .input(z.object({ hostname: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiHostHostnameIdentifyDevice = os
  .route({
    method: 'POST',
    path: '/api/host/{hostname}/identify_device',
    tags: ['Host'],
    description:
      '\n        Identify a device by switching on the device light for N seconds.\n        :param hostname: The hostname of the device to process.\n        :param device: The device identifier to process, e.g. ``/dev/dm-0`` or\n        ``ABC1234DEF567-1R1234_ABC8DE0Q``.\n        :param duration: The duration in seconds how long the LED should flash.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ hostname: z.string(), device: z.string(), duration: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameInventory = os
  .route({
    method: 'GET',
    path: '/api/host/{hostname}/inventory',
    tags: ['Host'],
    summary: 'Get inventory of a host',
  })
  .input(
    z.object({
      hostname: z.string(),
      refresh: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.object({
      addr: z.string().meta({ description: 'Host address' }),
      devices: z
        .array(
          z.object({
            available: z
              .boolean()
              .meta({ description: 'If the device can be provisioned to an OSD' }),
            device_id: z.string().meta({ description: "Device's udev ID" }),
            human_readable_type: z.string().meta({ description: 'Device type. ssd or hdd' }),
            lsm_data: z
              .object({
                errors: z.array(z.string()).meta({ description: '' }),
                health: z.string().meta({ description: '' }),
                ledSupport: z
                  .object({
                    FAILstatus: z.string().meta({ description: '' }),
                    FAILsupport: z.string().meta({ description: '' }),
                    IDENTstatus: z.string().meta({ description: '' }),
                    IDENTsupport: z.string().meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                linkSpeed: z.string().meta({ description: '' }),
                mediaType: z.string().meta({ description: '' }),
                rpm: z.string().meta({ description: '' }),
                serialNum: z.string().meta({ description: '' }),
                transport: z.string().meta({ description: '' }),
              })
              .meta({ description: '' }),
            lvs: z
              .array(
                z.object({
                  block_uuid: z.string().meta({ description: '' }),
                  cluster_fsid: z.string().meta({ description: '' }),
                  cluster_name: z.string().meta({ description: '' }),
                  name: z.string().meta({ description: '' }),
                  osd_fsid: z.string().meta({ description: '' }),
                  osd_id: z.string().meta({ description: '' }),
                  osdspec_affinity: z.string().meta({ description: '' }),
                  type: z.string().meta({ description: '' }),
                }),
              )
              .meta({ description: '' }),
            osd_ids: z.array(z.int()).meta({ description: 'Device OSD IDs' }),
            path: z.string().meta({ description: 'Device path' }),
            rejected_reasons: z.array(z.string()).meta({ description: '' }),
            sys_api: z
              .object({
                human_readable_size: z.string().meta({ description: '' }),
                locked: z.int().meta({ description: '' }),
                model: z.string().meta({ description: '' }),
                nr_requests: z.string().meta({ description: '' }),
                partitions: z
                  .object({
                    partition_name: z
                      .object({
                        holders: z.array(z.string()).meta({ description: '' }),
                        human_readable_size: z.string().meta({ description: '' }),
                        sectors: z.string().meta({ description: '' }),
                        sectorsize: z.int().meta({ description: '' }),
                        size: z.int().meta({ description: '' }),
                        start: z.string().meta({ description: '' }),
                      })
                      .meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                path: z.string().meta({ description: '' }),
                removable: z.string().meta({ description: '' }),
                rev: z.string().meta({ description: '' }),
                ro: z.string().meta({ description: '' }),
                rotational: z.string().meta({ description: '' }),
                sas_address: z.string().meta({ description: '' }),
                sas_device_handle: z.string().meta({ description: '' }),
                scheduler_mode: z.string().meta({ description: '' }),
                sectors: z.int().meta({ description: '' }),
                sectorsize: z.string().meta({ description: '' }),
                size: z.int().meta({ description: '' }),
                support_discard: z.string().meta({ description: '' }),
                vendor: z.string().meta({ description: '' }),
              })
              .meta({ description: '' }),
          }),
        )
        .meta({ description: 'Host devices' }),
      labels: z.array(z.string()).meta({ description: 'Host labels' }),
      name: z.string().meta({ description: 'Hostname' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameSmart = os
  .route({ method: 'GET', path: '/api/host/{hostname}/smart', tags: ['Host'] })
  .input(z.object({ hostname: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiDiscoveryauth = os
  .route({
    method: 'GET',
    path: '/api/iscsi/discoveryauth',
    tags: ['Iscsi'],
    summary: 'Get Iscsi discoveryauth Details',
  })
  .output(
    z.array(
      z.object({
        mutual_password: z.string().meta({ description: '' }).exactOptional(),
        mutual_user: z.string().meta({ description: '' }).exactOptional(),
        password: z.string().meta({ description: 'password' }).exactOptional(),
        user: z.string().meta({ description: 'username' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiIscsiDiscoveryauth = os
  .route({
    method: 'PUT',
    path: '/api/iscsi/discoveryauth',
    tags: ['Iscsi'],
    summary: 'Set Iscsi discoveryauth',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      user: z.string(),
      password: z.string(),
      mutual_user: z.string(),
      mutual_password: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiTarget = os
  .route({ method: 'GET', path: '/api/iscsi/target', tags: ['IscsiTarget'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIscsiTarget = os
  .route({
    method: 'POST',
    path: '/api/iscsi/target',
    tags: ['IscsiTarget'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      acl_enabled: z.string().exactOptional(),
      auth: z.string().exactOptional(),
      clients: z.string().exactOptional(),
      disks: z.string().exactOptional(),
      groups: z.string().exactOptional(),
      portals: z.string().exactOptional(),
      target_controls: z.string().exactOptional(),
      target_iqn: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiTargetTargetIqn = os
  .route({ method: 'GET', path: '/api/iscsi/target/{target_iqn}', tags: ['IscsiTarget'] })
  .input(z.object({ target_iqn: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiIscsiTargetTargetIqn = os
  .route({
    method: 'PUT',
    path: '/api/iscsi/target/{target_iqn}',
    tags: ['IscsiTarget'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      target_iqn: z.string(),
      acl_enabled: z.string().exactOptional(),
      auth: z.string().exactOptional(),
      clients: z.string().exactOptional(),
      disks: z.string().exactOptional(),
      groups: z.string().exactOptional(),
      new_target_iqn: z.string().exactOptional(),
      portals: z.string().exactOptional(),
      target_controls: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiIscsiTargetTargetIqn = os
  .route({
    method: 'DELETE',
    path: '/api/iscsi/target/{target_iqn}',
    tags: ['IscsiTarget'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ target_iqn: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogsAll = os
  .route({
    method: 'GET',
    path: '/api/logs/all',
    tags: ['Logs'],
    summary: 'Display Logs Configuration',
  })
  .output(
    z.object({
      audit_log: z
        .array(
          z.object({
            addrs: z
              .object({
                addrvec: z
                  .array(
                    z.object({
                      addr: z.string().meta({ description: 'IP Address' }),
                      nonce: z.int().meta({ description: '' }),
                      type: z.string().meta({ description: '' }),
                    }),
                  )
                  .meta({ description: '' }),
              })
              .meta({ description: '' }),
            channel: z.string().meta({ description: '' }),
            message: z.string().meta({ description: '' }),
            name: z.string().meta({ description: '' }),
            priority: z.string().meta({ description: '' }),
            rank: z.string().meta({ description: '' }),
            seq: z.int().meta({ description: '' }),
            stamp: z.string().meta({ description: '' }),
          }),
        )
        .meta({ description: 'Audit log' }),
      clog: z.array(z.string()).meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiLabelNameValues = os
  .route({
    method: 'GET',
    path: '/api/loki/label/{name}/values',
    tags: ['Loki'],
    description:
      '\n        List known values for a label within a time span.\n\n        Accepts Loki query params: start, end, since, query.\n        ',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiLabels = os
  .route({
    method: 'GET',
    path: '/api/loki/labels',
    tags: ['Loki'],
    description:
      '\n        List known label names within a time span.\n\n        Accepts Loki query params: start, end, since, query.\n        ',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiQuery = os
  .route({
    method: 'GET',
    path: '/api/loki/query',
    tags: ['Loki'],
    description:
      '\n        Instant query against Loki.\n\n        Evaluates a LogQL query at a single point in time. Intended for metric\n        queries such as rate() or count_over_time(). Accepts Loki query params:\n        query, limit, time, direction.\n        ',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiQueryRange = os
  .route({
    method: 'GET',
    path: '/api/loki/query_range',
    tags: ['Loki'],
    description:
      '\n        Range query against Loki.\n\n        Queries logs or metrics over a time range. Accepts Loki query params:\n        query, limit, start, end, since, step, interval, direction.\n        ',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMgrModule = os
  .route({
    method: 'GET',
    path: '/api/mgr/module',
    tags: ['MgrModule'],
    summary: 'List Mgr modules',
    description:
      "\n        Get the list of managed modules.\n        :return: A list of objects with the fields 'enabled', 'name' and 'options'.\n        :rtype: list\n        ",
  })
  .output(
    z.array(
      z.object({
        always_on: z.boolean().meta({ description: 'Is it an always on module?' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Is Module Enabled' }).exactOptional(),
        name: z.string().meta({ description: 'Module Name' }).exactOptional(),
        options: z
          .object({
            Option_name: z
              .object({
                default_value: z.int().meta({ description: 'Default value for the option' }),
                desc: z.string().meta({ description: 'Description of the option' }),
                enum_allowed: z.array(z.string()).meta({ description: '' }),
                flags: z.int().meta({ description: 'List of flags associated' }),
                level: z.string().meta({ description: 'Option level' }),
                long_desc: z.string().meta({ description: 'Elaborated description' }),
                max: z.string().meta({ description: 'Maximum value' }),
                min: z.string().meta({ description: 'Minimum value' }),
                name: z.string().meta({ description: 'Name of the option' }),
                see_also: z.array(z.string()).meta({ description: 'Related options' }),
                tags: z.array(z.string()).meta({ description: 'Tags associated with the option' }),
                type: z.string().meta({ description: 'Type of the option' }),
              })
              .meta({ description: 'Options' }),
          })
          .meta({ description: 'Module Options' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMgrModuleModuleName = os
  .route({
    method: 'GET',
    path: '/api/mgr/module/{module_name}',
    tags: ['MgrModule'],
    description:
      '\n        Retrieve the values of the persistent configuration settings.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :return: The values of the module options.\n        :rtype: dict\n        ',
  })
  .input(z.object({ module_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMgrModuleModuleName = os
  .route({
    method: 'PUT',
    path: '/api/mgr/module/{module_name}',
    tags: ['MgrModule'],
    description:
      '\n        Set the values of the persistent configuration settings.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :param config: The values of the module options to be stored.\n        :type config: dict\n        ',
    successDescription: 'Resource updated.',
  })
  .input(z.object({ module_name: z.string(), config: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMgrModuleModuleNameDisable = os
  .route({
    method: 'POST',
    path: '/api/mgr/module/{module_name}/disable',
    tags: ['MgrModule'],
    description:
      '\n        Disable the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ module_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMgrModuleModuleNameEnable = os
  .route({
    method: 'POST',
    path: '/api/mgr/module/{module_name}/enable',
    tags: ['MgrModule'],
    summary: 'Enable Mgr module',
    description:
      '\n        Enable the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :param force: Force enablement when not all mgr daemons support the module.\n        :type force: bool\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      module_name: z.string(),
      force: z
        .boolean()
        .default(false)
        .meta({ description: 'Force enablement when not all mgr daemons support the module' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMgrModuleModuleNameOptions = os
  .route({
    method: 'GET',
    path: '/api/mgr/module/{module_name}/options',
    tags: ['MgrModule'],
    description:
      '\n        Get the module options of the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :return: The module options as list of dicts.\n        :rtype: list\n        ',
  })
  .input(z.object({ module_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitor = os
  .route({ method: 'GET', path: '/api/monitor', tags: ['Monitor'], summary: 'Get Monitor Details' })
  .output(
    z.object({
      in_quorum: z
        .array(
          z.object({
            addr: z.string().meta({ description: '' }),
            name: z.string().meta({ description: '' }),
            priority: z.int().meta({ description: '' }),
            public_addr: z.string().meta({ description: '' }),
            public_addrs: z
              .object({
                addrvec: z
                  .array(
                    z.object({
                      addr: z.string().meta({ description: '' }),
                      nonce: z.int().meta({ description: '' }),
                      type: z.string().meta({ description: '' }),
                    }),
                  )
                  .meta({ description: '' }),
              })
              .meta({ description: '' }),
            rank: z.int().meta({ description: '' }),
            stats: z
              .object({ num_sessions: z.array(z.int()).meta({ description: '' }) })
              .meta({ description: '' }),
            weight: z.int().meta({ description: '' }),
          }),
        )
        .meta({ description: '' }),
      mon_status: z
        .object({
          election_epoch: z.int().meta({ description: '' }),
          extra_probe_peers: z.array(z.string()).meta({ description: '' }),
          feature_map: z
            .object({
              client: z
                .array(
                  z.object({
                    features: z.string().meta({ description: '' }),
                    num: z.int().meta({ description: '' }),
                    release: z.string().meta({ description: '' }),
                  }),
                )
                .meta({ description: '' }),
              mds: z
                .array(
                  z.object({
                    features: z.string().meta({ description: '' }),
                    num: z.int().meta({ description: '' }),
                    release: z.string().meta({ description: '' }),
                  }),
                )
                .meta({ description: '' }),
              mgr: z
                .array(
                  z.object({
                    features: z.string().meta({ description: '' }),
                    num: z.int().meta({ description: '' }),
                    release: z.string().meta({ description: '' }),
                  }),
                )
                .meta({ description: '' }),
              mon: z
                .array(
                  z.object({
                    features: z.string().meta({ description: '' }),
                    num: z.int().meta({ description: '' }),
                    release: z.string().meta({ description: '' }),
                  }),
                )
                .meta({ description: '' }),
            })
            .meta({ description: '' }),
          features: z
            .object({
              quorum_con: z.string().meta({ description: '' }),
              quorum_mon: z.array(z.string()).meta({ description: '' }),
              required_con: z.string().meta({ description: '' }),
              required_mon: z.array(z.int()).meta({ description: '' }),
            })
            .meta({ description: '' }),
          monmap: z
            .object({
              created: z.string().meta({ description: '' }),
              epoch: z.int().meta({ description: '' }),
              features: z
                .object({
                  optional: z.array(z.string()).meta({ description: '' }),
                  persistent: z.array(z.string()).meta({ description: '' }),
                })
                .meta({ description: '' }),
              fsid: z.string().meta({ description: '' }),
              min_mon_release: z.int().meta({ description: '' }),
              min_mon_release_name: z.string().meta({ description: '' }),
              modified: z.string().meta({ description: '' }),
              mons: z
                .array(
                  z.object({
                    addr: z.string().meta({ description: '' }),
                    name: z.string().meta({ description: '' }),
                    priority: z.int().meta({ description: '' }),
                    public_addr: z.string().meta({ description: '' }),
                    public_addrs: z
                      .object({
                        addrvec: z
                          .array(
                            z.object({
                              addr: z.string().meta({ description: '' }),
                              nonce: z.int().meta({ description: '' }),
                              type: z.string().meta({ description: '' }),
                            }),
                          )
                          .meta({ description: '' }),
                      })
                      .meta({ description: '' }),
                    rank: z.int().meta({ description: '' }),
                    stats: z
                      .object({ num_sessions: z.array(z.int()).meta({ description: '' }) })
                      .meta({ description: '' }),
                    weight: z.int().meta({ description: '' }),
                  }),
                )
                .meta({ description: '' }),
            })
            .meta({ description: '' }),
          name: z.string().meta({ description: '' }),
          outside_quorum: z.array(z.string()).meta({ description: '' }),
          quorum: z.array(z.int()).meta({ description: '' }),
          quorum_age: z.int().meta({ description: '' }),
          rank: z.int().meta({ description: '' }),
          state: z.string().meta({ description: '' }),
          sync_provider: z.array(z.string()).meta({ description: '' }),
        })
        .meta({ description: '' }),
      out_quorum: z.array(z.int()).meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMotd = os
  .route({
    method: 'POST',
    path: '/api/motd',
    tags: ['Motd'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ expires: z.string(), message: z.string(), severity: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMotdClear = os
  .route({
    method: 'DELETE',
    path: '/api/motd/clear',
    tags: ['Motd'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMultiClusterAuth = os
  .route({
    method: 'POST',
    path: '/api/multi-cluster/auth',
    tags: ['Multi-cluster'],
    summary: 'Authenticate to a remote cluster',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      cluster_alias: z.string(),
      hub_url: z.string().exactOptional(),
      password: z.string().exactOptional(),
      ssl_certificate: z.string().exactOptional(),
      ssl_verify: z.boolean().default(false).exactOptional(),
      ttl: z.string().exactOptional(),
      url: z.string(),
      username: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterCheckTokenStatus = os
  .route({ method: 'GET', path: '/api/multi-cluster/check_token_status', tags: ['Multi-cluster'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMultiClusterDeleteClusterClusterNameClusterUser = os
  .route({
    method: 'DELETE',
    path: '/api/multi-cluster/delete_cluster/{cluster_name}/{cluster_user}',
    tags: ['Multi-cluster'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ cluster_name: z.string(), cluster_user: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterEditCluster = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/edit_cluster',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      cluster_alias: z.string(),
      name: z.string(),
      ssl_certificate: z.string().exactOptional(),
      url: z.string(),
      username: z.string(),
      verify: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterGetConfig = os
  .route({ method: 'GET', path: '/api/multi-cluster/get_config', tags: ['Multi-cluster'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterGetPrometheusApiUrl = os
  .route({
    method: 'GET',
    path: '/api/multi-cluster/get_prometheus_api_url',
    tags: ['Multi-cluster'],
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterReconnectCluster = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/reconnect_cluster',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      cluster_token: z.string().exactOptional(),
      password: z.string().exactOptional(),
      ssl_certificate: z.string().exactOptional(),
      ssl_verify: z.boolean().default(false).exactOptional(),
      ttl: z.string().exactOptional(),
      url: z.string(),
      username: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterSecurityConfig = os
  .route({ method: 'GET', path: '/api/multi-cluster/security_config', tags: ['Multi-cluster'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterSetConfig = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/set_config',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ config: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaCluster = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/cluster',
    tags: ['NFS-Ganesha'],
    summary: 'List NFS-Ganesha clusters',
  })
  .input(z.object({ info: z.stringbool().exactOptional() }))
  .output(
    z.array(
      z.object({
        backend: z
          .array(
            z.object({
              hostname: z.string().meta({ description: 'Backend hostname' }),
              ip: z.string().meta({ description: 'Backend IP address' }),
              port: z.int().meta({ description: 'Backend port' }).exactOptional(),
              status: z.string().meta({ description: 'Backend daemon status' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of NFS backend daemons' })
          .exactOptional(),
        deployment_type: z
          .string()
          .meta({ description: 'Deployment type (standalone, active-active, or active-passive)' })
          .exactOptional(),
        enable_nfsv3: z
          .boolean()
          .meta({ description: 'Whether NFSv3 is enabled for the cluster' })
          .exactOptional(),
        enable_rdma: z
          .boolean()
          .meta({ description: 'Whether RDMA transport is enabled for the cluster' })
          .exactOptional(),
        error: z
          .string()
          .meta({ description: 'Error encountered while fetching the cluster info' })
          .exactOptional(),
        ingress_mode: z.string().meta({ description: 'Ingress mode' }).exactOptional(),
        monitor_port: z.int().meta({ description: 'Monitor port' }).exactOptional(),
        name: z.string().meta({ description: 'Cluster identifier' }).exactOptional(),
        placement: z
          .object({
            count: z.int().meta({ description: 'Number of daemons' }).exactOptional(),
            hosts: z.array(z.string()).meta({ description: 'List of hosts' }).exactOptional(),
            label: z.string().meta({ description: 'Host label' }).exactOptional(),
          })
          .meta({ description: 'Orchestrator placement specification' })
          .exactOptional(),
        port: z.int().meta({ description: 'Ingress port' }).exactOptional(),
        virtual_ip: z.string().meta({ description: 'Virtual IP address' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNfsGaneshaCluster = os
  .route({
    method: 'POST',
    path: '/api/nfs-ganesha/cluster',
    tags: ['NFS-Ganesha'],
    summary: 'Create an NFS cluster',
    description: 'Create an NFS-Ganesha cluster.',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      bind_addrs: z
        .array(z.object({}))
        .meta({ description: 'Host to IP bind address mappings' })
        .exactOptional(),
      cluster_id: z.string().meta({ description: 'Cluster identifier' }),
      enable_nfsv3: z.boolean().meta({ description: 'Enable NFSv3 protocol' }).exactOptional(),
      enable_rdma: z.boolean().meta({ description: 'Enable NFS over RDMA' }).exactOptional(),
      ingress: z.boolean().meta({ description: 'Enable ingress' }).exactOptional(),
      ingress_mode: z
        .string()
        .meta({
          description: 'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
        })
        .exactOptional(),
      ingress_placement: z.string().meta({ description: 'Ingress placement spec' }).exactOptional(),
      monitoring_addrs: z
        .array(z.object({}))
        .meta({ description: 'Host to IP monitoring address mappings' })
        .exactOptional(),
      monitoring_port: z.int().meta({ description: 'Monitoring port' }).exactOptional(),
      networks: z.array(z.string()).meta({ description: 'Public networks' }).exactOptional(),
      placement: z
        .string()
        .meta({
          description:
            'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
        })
        .exactOptional(),
      port: z.int().meta({ description: 'Port to use' }).exactOptional(),
      rdma_port: z.int().meta({ description: 'RDMA port' }).exactOptional(),
      virtual_ip: z.string().meta({ description: 'Virtual IP for ingress' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaClusterClusterId = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/cluster/{cluster_id}',
    tags: ['NFS-Ganesha'],
    summary: 'Get a single NFS-Ganesha cluster',
  })
  .input(z.object({ cluster_id: z.string() }))
  .output(
    z.object({
      backend: z
        .array(
          z.object({
            hostname: z.string().meta({ description: 'Backend hostname' }),
            ip: z.string().meta({ description: 'Backend IP address' }),
            port: z.int().meta({ description: 'Backend port' }).exactOptional(),
            status: z.string().meta({ description: 'Backend daemon status' }).exactOptional(),
          }),
        )
        .meta({ description: 'List of NFS backend daemons' }),
      deployment_type: z
        .string()
        .meta({ description: 'Deployment type (standalone, active-active, or active-passive)' })
        .exactOptional(),
      enable_nfsv3: z
        .boolean()
        .meta({ description: 'Whether NFSv3 is enabled for the cluster' })
        .exactOptional(),
      enable_rdma: z
        .boolean()
        .meta({ description: 'Whether RDMA transport is enabled for the cluster' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'Error encountered while fetching the cluster info' })
        .exactOptional(),
      ingress_mode: z.string().meta({ description: 'Ingress mode' }).exactOptional(),
      monitor_port: z.int().meta({ description: 'Monitor port' }).exactOptional(),
      name: z.string().meta({ description: 'Cluster identifier' }),
      placement: z
        .object({
          count: z.int().meta({ description: 'Number of daemons' }).exactOptional(),
          hosts: z.array(z.string()).meta({ description: 'List of hosts' }).exactOptional(),
          label: z.string().meta({ description: 'Host label' }).exactOptional(),
        })
        .meta({ description: 'Orchestrator placement specification' }),
      port: z.int().meta({ description: 'Ingress port' }).exactOptional(),
      virtual_ip: z.string().meta({ description: 'Virtual IP address' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiNfsGaneshaClusterClusterId = os
  .route({
    method: 'DELETE',
    path: '/api/nfs-ganesha/cluster/{cluster_id}',
    tags: ['NFS-Ganesha'],
    summary: 'Delete an NFS cluster',
    description: 'Delete an NFS-Ganesha cluster.',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ cluster_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaExport = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/export',
    tags: ['NFS-Ganesha'],
    summary: 'List all or cluster specific NFS-Ganesha exports',
  })
  .input(
    z.object({
      cluster_id: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        access_type: z.string().meta({ description: 'Export access type' }).exactOptional(),
        clients: z
          .array(
            z.object({
              access_type: z.string().meta({ description: 'Client access type' }),
              addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
              squash: z.string().meta({ description: 'Client squash policy' }),
            }),
          )
          .meta({ description: 'List of client configurations' })
          .exactOptional(),
        cluster_id: z.string().meta({ description: 'Cluster identifier' }).exactOptional(),
        export_id: z.int().meta({ description: 'Export ID' }).exactOptional(),
        fsal: z
          .object({
            fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
            name: z.string().meta({ description: 'name of FSAL' }),
            sec_label_xattr: z
              .string()
              .meta({ description: 'Name of xattr for security label' })
              .exactOptional(),
            user_id: z.string().meta({ description: 'User id' }).exactOptional(),
          })
          .meta({ description: 'FSAL configuration' })
          .exactOptional(),
        path: z.string().meta({ description: 'Export path' }).exactOptional(),
        protocols: z.array(z.int()).meta({ description: 'List of protocol types' }).exactOptional(),
        pseudo: z.string().meta({ description: 'Pseudo FS path' }).exactOptional(),
        security_label: z.string().meta({ description: 'Security label' }).exactOptional(),
        squash: z.string().meta({ description: 'Export squash policy' }).exactOptional(),
        transports: z
          .array(z.string())
          .meta({ description: 'List of transport types' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNfsGaneshaExport = os
  .route({
    method: 'POST',
    path: '/api/nfs-ganesha/export',
    tags: ['NFS-Ganesha'],
    summary: 'Creates a new NFS-Ganesha export',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      access_type: z.string().meta({ description: 'Export access type' }),
      clients: z
        .array(
          z.object({
            access_type: z.string().meta({ description: 'Client access type' }),
            addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
            squash: z.string().meta({ description: 'Client squash policy' }),
          }),
        )
        .meta({ description: 'List of client configurations' }),
      cluster_id: z.string().meta({ description: 'Cluster identifier' }),
      fsal: z
        .object({
          fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
          name: z.string().meta({ description: 'name of FSAL' }),
          sec_label_xattr: z
            .string()
            .meta({ description: 'Name of xattr for security label' })
            .exactOptional(),
        })
        .meta({ description: 'FSAL configuration' }),
      path: z.string().meta({ description: 'Export path' }),
      protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
      pseudo: z.string().meta({ description: 'Pseudo FS path' }),
      security_label: z.string().meta({ description: 'Security label' }),
      squash: z.string().meta({ description: 'Export squash policy' }),
      transports: z.array(z.string()).meta({ description: 'List of transport types' }),
    }),
  )
  .output(
    z.object({
      access_type: z.string().meta({ description: 'Export access type' }),
      clients: z
        .array(
          z.object({
            access_type: z.string().meta({ description: 'Client access type' }),
            addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
            squash: z.string().meta({ description: 'Client squash policy' }),
          }),
        )
        .meta({ description: 'List of client configurations' }),
      cluster_id: z.string().meta({ description: 'Cluster identifier' }),
      export_id: z.int().meta({ description: 'Export ID' }),
      fsal: z
        .object({
          fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
          name: z.string().meta({ description: 'name of FSAL' }),
          sec_label_xattr: z
            .string()
            .meta({ description: 'Name of xattr for security label' })
            .exactOptional(),
          user_id: z.string().meta({ description: 'User id' }).exactOptional(),
        })
        .meta({ description: 'FSAL configuration' }),
      path: z.string().meta({ description: 'Export path' }),
      protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
      pseudo: z.string().meta({ description: 'Pseudo FS path' }),
      security_label: z.string().meta({ description: 'Security label' }),
      squash: z.string().meta({ description: 'Export squash policy' }),
      transports: z.array(z.string()).meta({ description: 'List of transport types' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaExportClusterIdExportId = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/export/{cluster_id}/{export_id}',
    tags: ['NFS-Ganesha'],
    summary: 'Get an NFS-Ganesha export',
  })
  .input(z.object({ cluster_id: z.string(), export_id: z.string() }))
  .output(
    z.object({
      access_type: z.string().meta({ description: 'Export access type' }),
      clients: z
        .array(
          z.object({
            access_type: z.string().meta({ description: 'Client access type' }),
            addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
            squash: z.string().meta({ description: 'Client squash policy' }),
          }),
        )
        .meta({ description: 'List of client configurations' }),
      cluster_id: z.string().meta({ description: 'Cluster identifier' }),
      export_id: z.int().meta({ description: 'Export ID' }),
      fsal: z
        .object({
          fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
          name: z.string().meta({ description: 'name of FSAL' }),
          sec_label_xattr: z
            .string()
            .meta({ description: 'Name of xattr for security label' })
            .exactOptional(),
          user_id: z.string().meta({ description: 'User id' }).exactOptional(),
        })
        .meta({ description: 'FSAL configuration' }),
      path: z.string().meta({ description: 'Export path' }),
      protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
      pseudo: z.string().meta({ description: 'Pseudo FS path' }),
      security_label: z.string().meta({ description: 'Security label' }),
      squash: z.string().meta({ description: 'Export squash policy' }),
      transports: z.array(z.string()).meta({ description: 'List of transport types' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNfsGaneshaExportClusterIdExportId = os
  .route({
    method: 'PUT',
    path: '/api/nfs-ganesha/export/{cluster_id}/{export_id}',
    tags: ['NFS-Ganesha'],
    summary: 'Updates an NFS-Ganesha export',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      cluster_id: z.string(),
      export_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      access_type: z.string().meta({ description: 'Export access type' }),
      clients: z
        .array(
          z.object({
            access_type: z.string().meta({ description: 'Client access type' }),
            addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
            squash: z.string().meta({ description: 'Client squash policy' }),
          }),
        )
        .meta({ description: 'List of client configurations' }),
      fsal: z
        .object({
          fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
          name: z.string().meta({ description: 'name of FSAL' }),
          sec_label_xattr: z
            .string()
            .meta({ description: 'Name of xattr for security label' })
            .exactOptional(),
        })
        .meta({ description: 'FSAL configuration' }),
      path: z.string().meta({ description: 'Export path' }),
      protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
      pseudo: z.string().meta({ description: 'Pseudo FS path' }),
      security_label: z.string().meta({ description: 'Security label' }),
      squash: z.string().meta({ description: 'Export squash policy' }),
      transports: z.array(z.string()).meta({ description: 'List of transport types' }),
    }),
  )
  .output(
    z.object({
      access_type: z.string().meta({ description: 'Export access type' }),
      clients: z
        .array(
          z.object({
            access_type: z.string().meta({ description: 'Client access type' }),
            addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
            squash: z.string().meta({ description: 'Client squash policy' }),
          }),
        )
        .meta({ description: 'List of client configurations' }),
      cluster_id: z.string().meta({ description: 'Cluster identifier' }),
      export_id: z.int().meta({ description: 'Export ID' }),
      fsal: z
        .object({
          fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
          name: z.string().meta({ description: 'name of FSAL' }),
          sec_label_xattr: z
            .string()
            .meta({ description: 'Name of xattr for security label' })
            .exactOptional(),
          user_id: z.string().meta({ description: 'User id' }).exactOptional(),
        })
        .meta({ description: 'FSAL configuration' }),
      path: z.string().meta({ description: 'Export path' }),
      protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
      pseudo: z.string().meta({ description: 'Pseudo FS path' }),
      security_label: z.string().meta({ description: 'Security label' }),
      squash: z.string().meta({ description: 'Export squash policy' }),
      transports: z.array(z.string()).meta({ description: 'List of transport types' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiNfsGaneshaExportClusterIdExportId = os
  .route({
    method: 'DELETE',
    path: '/api/nfs-ganesha/export/{cluster_id}/{export_id}',
    tags: ['NFS-Ganesha'],
    summary: 'Deletes an NFS-Ganesha export',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      cluster_id: z.string(),
      export_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGateway = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get information about the NVMeoF gateway',
  })
  .input(
    z.object({
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayGroup = os
  .route({ method: 'GET', path: '/api/nvmeof/gateway/group', tags: ['NVMe-oF Gateway'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofGatewayIoStats = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/gateway/io_stats',
    tags: ['NVMe-oF Gateway'],
    summary: 'Enable or disable IO statistics collection',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      enabled: z.boolean().meta({ description: 'Enable IO statistics collection' }),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayListenerInfoNqn = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/listener_info/{nqn}',
    tags: ['NVMe-oF Gateway'],
    summary: "Get NVMeoF gateway's listeners info",
  })
  .input(
    z.object({
      nqn: z.string(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayLogLevel = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/log_level',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF gateway log level information',
  })
  .input(
    z.object({
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofGatewayLogLevel = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/gateway/log_level',
    tags: ['NVMe-oF Gateway'],
    summary: 'Set NVMeoF gateway log levels',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      log_level: z.string().meta({ description: 'Log level' }),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofGatewayRefreshNetwork = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/gateway/refresh_network',
    tags: ['NVMe-oF Gateway'],
    summary: 'Re-evaluate subsystem network masks and update auto-listeners for this gateway',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      nqn: z.string().default('').meta({ description: 'NVMeoF subsystem NQN' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/stats',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF statistics for the gateway',
  })
  .input(
    z.object({
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayThreadStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/thread_stats',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF thread statistics for the gateway',
  })
  .input(
    z.object({
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayVersion = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/version',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get the version of the NVMeoF gateway',
  })
  .input(
    z.object({
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSpdkLogLevel = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/spdk/log_level',
    tags: ['NVMe-oF SPDK'],
    summary: 'Get NVMeoF gateway spdk log levels',
  })
  .input(
    z.object({
      all_log_flags: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSpdkLogLevel = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/spdk/log_level',
    tags: ['NVMe-oF SPDK'],
    summary: 'Set NVMeoF gateway spdk log levels',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      extra_log_flags: z.array(z.string()).meta({ description: 'Extra log flags' }).exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      log_level: z.string().meta({ description: 'SPDK log level' }).exactOptional(),
      print_level: z.string().meta({ description: 'SPDK print level' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSpdkLogLevelDisable = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/spdk/log_level/disable',
    tags: ['NVMe-oF SPDK'],
    summary: 'Disable NVMeoF gateway spdk log',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      extra_log_flags: z.array(z.string()).meta({ description: 'Extra log flags' }).exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystem = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem',
    tags: ['NVMe-oF Subsystem'],
    summary: 'List all NVMeoF subsystems',
  })
  .input(
    z.object({
      nqn: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      serial_number: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNvmeofSubsystem = os
  .route({
    method: 'POST',
    path: '/api/nvmeof/subsystem',
    tags: ['NVMe-oF Subsystem'],
    summary: 'Create a new NVMeoF subsystem',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }).exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      max_namespaces: z.int().meta({ description: 'Maximum number of namespaces' }).exactOptional(),
      model_name: z.string().meta({ description: 'Subsystem model name' }).exactOptional(),
      network_mask: z
        .array(z.string())
        .meta({ description: 'Network mask to automatically create listeners' })
        .exactOptional(),
      no_group_append: z
        .boolean()
        .default(false)
        .meta({ description: 'Do not append gateway group name to the NQN' })
        .exactOptional(),
      nqn: z.string().meta({ description: 'NVMeoF subsystem NQN' }),
      port: z.int().meta({ description: 'Port to use for the created listeners' }).exactOptional(),
      secure_listeners: z
        .boolean()
        .default(false)
        .meta({ description: 'Make all the auto-listeners for this subsystem secure' })
        .exactOptional(),
      serial_number: z.string().meta({ description: 'Subsystem serial number' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
      use_group_config_network_masks: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqn = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}',
    tags: ['NVMe-oF Subsystem'],
    summary: 'Get information from a specific NVMeoF subsystem',
  })
  .input(
    z.object({
      nqn: z.string(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiNvmeofSubsystemNqn = os
  .route({
    method: 'DELETE',
    path: '/api/nvmeof/subsystem/{nqn}',
    tags: ['NVMe-oF Subsystem'],
    summary: 'Delete an existing NVMeoF subsystem',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      nqn: z.string(),
      force: z.stringbool().exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnChangeKey = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/change_key',
    tags: ['NVMe-oF Subsystem'],
    summary: 'Change subsystem inband authentication key',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnConnection = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/connection',
    tags: ['NVMe-oF Subsystem Connection'],
    summary: 'List all NVMeoF Subsystem Connections',
  })
  .input(
    z.object({
      nqn: z.preprocess((val) => (val === '' ? undefined : val), z.string()),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnHost = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/host',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'List all allowed hosts for an NVMeoF subsystem',
  })
  .input(
    z.object({
      nqn: z.string(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNvmeofSubsystemNqnHost = os
  .route({
    method: 'POST',
    path: '/api/nvmeof/subsystem/{nqn}/host',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'Allow hosts to access an NVMeoF subsystem',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      nqn: z.string(),
      dhchap_controller_key: z.string().exactOptional(),
      dhchap_key: z.string().exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
      psk: z.string().exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiNvmeofSubsystemNqnHostHostNqn = os
  .route({
    method: 'DELETE',
    path: '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'Disallow hosts from accessing an NVMeoF subsystem',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      nqn: z.string(),
      host_nqn: z.string(),
      force: z.stringbool().exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      keep_connections: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}/change_controller_key',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'Change host DH-HMAC-CHAP controller key',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      host_nqn: z.string(),
      dhchap_controller_key: z.string().meta({ description: 'Host DH-HMAC-CHAP controller key' }),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnHostHostNqnChangeKey = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}/change_key',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'Change host DH-HMAC-CHAP key',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      host_nqn: z.string(),
      dhchap_key: z.string().meta({ description: 'Host DH-HMAC-CHAP key' }),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnHostHostNqnDelControllerKey = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}/del_controller_key',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'Delete host DH-HMAC-CHAP controller key',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      host_nqn: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnHostHostNqnDelKey = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}/del_key',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'Delete host DH-HMAC-CHAP key',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      host_nqn: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnListener = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/listener',
    tags: ['NVMe-oF Subsystem Listener'],
    summary: 'List all NVMeoF listeners',
  })
  .input(
    z.object({
      nqn: z.string(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNvmeofSubsystemNqnListener = os
  .route({
    method: 'POST',
    path: '/api/nvmeof/subsystem/{nqn}/listener',
    tags: ['NVMe-oF Subsystem Listener'],
    summary: 'Create a new NVMeoF listener',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      nqn: z.string(),
      adrfam: z
        .int()
        .default(0)
        .meta({ description: 'NVMeoF address family (0 - IPv4, 1 - IPv6)' })
        .exactOptional(),
      force: z
        .boolean()
        .default(false)
        .meta({ description: 'Allow contradiction in security with existing listeners' })
        .exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      host_name: z.string().meta({ description: 'NVMeoF hostname' }),
      secure: z
        .boolean()
        .default(false)
        .meta({ description: 'Use a secure channel' })
        .exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z.string().meta({ description: 'NVMeoF transport address' }),
      trsvcid: z.int().meta({ description: 'NVMeoF transport service port' }).exactOptional(),
      verify_host_name: z
        .boolean()
        .default(false)
        .meta({ description: "Fail if the host name doesn't match the gateway's host name" })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid = os
  .route({
    method: 'DELETE',
    path: '/api/nvmeof/subsystem/{nqn}/listener/{host_name}/{traddr}/{trsvcid}',
    tags: ['NVMe-oF Subsystem Listener'],
    summary: 'Delete an existing NVMeoF listener',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      nqn: z.string(),
      host_name: z.string(),
      traddr: z.string(),
      trsvcid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      adrfam: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force: z.stringbool().exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespace = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List all NVMeoF namespaces in a subsystem',
  })
  .input(
    z.object({
      nqn: z.preprocess((val) => (val === '' ? undefined : val), z.string()),
      nsid: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      uuid: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNvmeofSubsystemNqnNamespace = os
  .route({
    method: 'POST',
    path: '/api/nvmeof/subsystem/{nqn}/namespace',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Create a new NVMeoF namespace.',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      nqn: z.string(),
      block_size: z
        .int()
        .default(512)
        .meta({ description: 'NVMeoF namespace block size' })
        .exactOptional(),
      create_image: z
        .boolean()
        .default(false)
        .meta({ description: 'Create RBD image' })
        .exactOptional(),
      disable_auto_resize: z
        .string()
        .default('false')
        .meta({ description: 'Disable auto resize' })
        .exactOptional(),
      encryption_algorithm: z
        .string()
        .meta({ description: 'Algorithm to use for encryption' })
        .exactOptional(),
      encryption_format: z
        .array(z.string())
        .meta({ description: 'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas' })
        .exactOptional(),
      force: z
        .boolean()
        .default(false)
        .meta({ description: 'Force create namespace even it image is used by other namespace' })
        .exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      key_id: z
        .array(z.string())
        .meta({ description: 'Key ID(s) to use for encryption pass phrases, separated by commas' })
        .exactOptional(),
      load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
      location: z.string().meta({ description: 'Gateway location for namespace' }).exactOptional(),
      no_auto_visible: z
        .boolean()
        .default(false)
        .meta({ description: 'Namespace will be visible only for the allowed hosts' })
        .exactOptional(),
      nsid: z.string().meta({ description: 'Namespace ID' }).exactOptional(),
      rados_namespace: z.string().meta({ description: 'RADOS namespace name' }).exactOptional(),
      rbd_data_pool: z.string().meta({ description: 'RBD data pool name' }).exactOptional(),
      rbd_image_name: z.string().meta({ description: 'RBD image name' }),
      rbd_image_size: z.int().meta({ description: 'RBD image size' }).exactOptional(),
      rbd_pool: z.string().default('rbd').meta({ description: 'RBD pool name' }).exactOptional(),
      read_only: z
        .string()
        .default('false')
        .meta({ description: 'Read only namespace' })
        .exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      size: z
        .int()
        .meta({ description: 'Deprecated. Use `rbd_image_size` instead' })
        .exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
      trash_image: z
        .boolean()
        .default(false)
        .meta({ description: 'Trash the RBD image when namespace is removed' })
        .exactOptional(),
      uuid: z.string().meta({ description: 'UUID' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceListHosts = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/list_hosts',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List all NVMeoF namespaces with their allowed hosts',
  })
  .input(
    z.object({
      nqn: z.preprocess((val) => (val === '' ? undefined : val), z.string()),
      nsid: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      uuid: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceListLocations = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/list_locations',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List namespace distribution per site locations',
  })
  .input(
    z.object({
      nqn: z.preprocess((val) => (val === '' ? undefined : val), z.string()),
      nsid: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      uuid: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceNsid = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Get info from specified NVMeoF namespace',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiNvmeofSubsystemNqnNamespaceNsid = os
  .route({
    method: 'DELETE',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Delete an existing NVMeoF namespace',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      force: z.string().exactOptional(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiNvmeofSubsystemNqnNamespaceNsid = os
  .route({
    method: 'PATCH',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Update an existing NVMeoF namespace',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
      location: z.string().meta({ description: 'Namespace location' }).exactOptional(),
      r_mbytes_per_second: z.int().meta({ description: 'Read MB/s' }).exactOptional(),
      rbd_image_size: z.int().meta({ description: 'RBD image size' }).exactOptional(),
      rw_ios_per_second: z.int().meta({ description: 'Read/Write IOPS' }).exactOptional(),
      rw_mbytes_per_second: z.int().meta({ description: 'Read/Write MB/s' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
      trash_image: z
        .boolean()
        .meta({ description: 'Trash RBD image after removing namespace' })
        .exactOptional(),
      w_mbytes_per_second: z.int().meta({ description: 'Write MB/s' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidAddHost = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/add_host',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Adds a host to the specified NVMeoF namespace',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      force: z
        .boolean()
        .meta({
          description:
            'Allow adding the host to the namespace even if the host has no access to the subsystem',
        })
        .exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_load_balancing_group',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'set the load balancing group for specified NVMeoF namespace',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLocation = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_location',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Change the location of the specified NVMeoF namespace',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      location: z.string().meta({ description: 'Gateway location for namespace' }),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_visibility',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'changes the visibility of the specified NVMeoF namespace to all or selected hosts',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      auto_visible: z.boolean().meta({ description: 'True if visible to all hosts' }),
      force: z
        .boolean()
        .default(false)
        .meta({ description: 'True if visible to all hosts' })
        .exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidDelHost = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/del_host',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Removes a host from the specified NVMeoF namespace',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceNsidIoStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/io_stats',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Get IO stats from specified NVMeoF namespace',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      server_address: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      traddr: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidRefreshSize = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/refresh_size',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'refresh the specified NVMeoF namespace to current RBD image size',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidResize = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/resize',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'resize the specified NVMeoF namespace',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      rbd_image_size: z.int().meta({ description: 'RBD image size' }),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_auto_resize',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Enable or disable namespace auto resize when RBD image is resized',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      auto_resize_enabled: z
        .boolean()
        .meta({
          description: 'Enable or disable auto resize of namespace when RBD image is resized',
        }),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidSetQos = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_qos',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'set QOS for specified NVMeoF namespace',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      force: z
        .boolean()
        .default(false)
        .meta({ description: 'Set QOS limits even if they were changed by RBD' })
        .exactOptional(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      r_mbytes_per_second: z.int().meta({ description: 'Read MB/s' }).exactOptional(),
      rw_ios_per_second: z.int().meta({ description: 'Read/Write IOPS' }).exactOptional(),
      rw_mbytes_per_second: z.int().meta({ description: 'Read/Write MB/s' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
      w_mbytes_per_second: z.int().meta({ description: 'Write MB/s' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_rbd_trash_image',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary:
      'changes the trash image on delete of the specified NVMeoF                 namespace to all or selected hosts',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      rbd_trash_image_on_delete: z.boolean().meta({ description: 'True if active' }),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnNamespaceNsidUnpin = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/unpin',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Unpin namespace load balancing group',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      nsid: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks = os
  .route({
    method: 'PUT',
    path: '/api/nvmeof/subsystem/{nqn}/use_group_config_network_masks',
    tags: ['NVMe-oF Subsystem'],
    summary: 'Enable or disable the group config network mask for the subsystem',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      nqn: z.string(),
      gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
      server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
      traddr: z
        .string()
        .meta({ description: 'NVMeoF gateway address (deprecated)' })
        .exactOptional(),
      use_group_config_network_masks: z
        .boolean()
        .meta({ description: 'Enable or disable the group config network mask' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsd = os
  .route({ method: 'GET', path: '/api/osd', tags: ['OSD'] })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOsd = os
  .route({
    method: 'POST',
    path: '/api/osd',
    tags: ['OSD'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ data: z.string(), method: z.string(), tracking_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdFlags = os
  .route({ method: 'GET', path: '/api/osd/flags', tags: ['OSD'], summary: 'Display OSD Flags' })
  .output(z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOsdFlags = os
  .route({
    method: 'PUT',
    path: '/api/osd/flags',
    tags: ['OSD'],
    summary: 'Sets OSD flags for the entire cluster.',
    description:
      '\n        The `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` flags cannot be unset.\n        `purged_snapshots` cannot even be set. It is therefore required to at\n        least include those four flags for a successful operation.\n        ',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      flags: z
        .array(z.string())
        .meta({
          description:
            'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
        }),
    }),
  )
  .output(z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdFlagsIndividual = os
  .route({
    method: 'GET',
    path: '/api/osd/flags/individual',
    tags: ['OSD'],
    summary: 'Displays individual OSD flags',
  })
  .output(
    z.object({
      flags: z.array(z.string()).meta({ description: 'List of active flags' }),
      osd: z.int().meta({ description: 'OSD ID' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOsdFlagsIndividual = os
  .route({
    method: 'PUT',
    path: '/api/osd/flags/individual',
    tags: ['OSD'],
    summary: 'Sets OSD flags for a subset of individual OSDs.',
    description:
      '\n        Updates flags (`noout`, `noin`, `nodown`, `noup`) for an individual\n        subset of OSDs.\n        ',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      flags: z
        .object({
          nodown: z.boolean().meta({ description: 'Sets/unsets `nodown`' }).exactOptional(),
          noin: z.boolean().meta({ description: 'Sets/unsets `noin`' }).exactOptional(),
          noout: z.boolean().meta({ description: 'Sets/unsets `noout`' }).exactOptional(),
          noup: z.boolean().meta({ description: 'Sets/unsets `noup`' }).exactOptional(),
        })
        .meta({
          description:
            'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
        }),
      ids: z
        .array(z.int())
        .meta({ description: 'List of OSD ids the flags should be applied to.' }),
    }),
  )
  .output(
    z.object({
      added: z.array(z.string()).meta({ description: 'List of added flags' }),
      ids: z.array(z.int()).meta({ description: 'List of updated OSDs' }),
      removed: z.array(z.string()).meta({ description: 'List of removed flags' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSafeToDelete = os
  .route({
    method: 'GET',
    path: '/api/osd/safe_to_delete',
    tags: ['OSD'],
    description: '\n        :type ids: int|[int]\n        ',
  })
  .input(z.object({ svc_ids: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSafeToDestroy = os
  .route({
    method: 'GET',
    path: '/api/osd/safe_to_destroy',
    tags: ['OSD'],
    summary: 'Check If OSD is Safe to Destroy',
    description: '\n        :type ids: int|[int]\n        ',
  })
  .input(z.object({ ids: z.string() }))
  .output(
    z.object({
      active: z.array(z.int()).meta({ description: '' }),
      is_safe_to_destroy: z.boolean().meta({ description: 'Is OSD safe to destroy?' }),
      missing_stats: z.array(z.string()).meta({ description: '' }),
      safe_to_destroy: z.array(z.string()).meta({ description: 'Is OSD safe to destroy?' }),
      stored_pgs: z.array(z.string()).meta({ description: 'Stored Pool groups in Osd' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSettings = os
  .route({ method: 'GET', path: '/api/osd/settings', tags: ['OSD'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcId = os
  .route({
    method: 'GET',
    path: '/api/osd/{svc_id}',
    tags: ['OSD'],
    description:
      '\n        Returns collected data about an OSD.\n\n        :return: Returns the requested data.\n        ',
  })
  .input(z.object({ svc_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOsdSvcId = os
  .route({
    method: 'PUT',
    path: '/api/osd/{svc_id}',
    tags: ['OSD'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ svc_id: z.string(), device_class: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiOsdSvcId = os
  .route({
    method: 'DELETE',
    path: '/api/osd/{svc_id}',
    tags: ['OSD'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      svc_id: z.string(),
      preserve_id: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      force: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOsdSvcIdDestroy = os
  .route({
    method: 'POST',
    path: '/api/osd/{svc_id}/destroy',
    tags: ['OSD'],
    description:
      '\n        Mark osd as being destroyed. Keeps the ID intact (allowing reuse), but\n        removes cephx keys, config-key data and lockbox keys, rendering data\n        permanently unreadable.\n\n        The osd must be marked down before being destroyed.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ svc_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdDevices = os
  .route({ method: 'GET', path: '/api/osd/{svc_id}/devices', tags: ['OSD'] })
  .input(z.object({ svc_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdHistogram = os
  .route({
    method: 'GET',
    path: '/api/osd/{svc_id}/histogram',
    tags: ['OSD'],
    description: '\n        :return: Returns the histogram data.\n        ',
  })
  .input(z.object({ svc_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOsdSvcIdMark = os
  .route({
    method: 'PUT',
    path: '/api/osd/{svc_id}/mark',
    tags: ['OSD'],
    summary: 'Mark OSD flags (out, in, down, lost, ...)',
    description: '\n        Note: osd must be marked `down` before marking lost.\n        ',
    successDescription: 'Resource updated.',
  })
  .input(z.object({ svc_id: z.string(), action: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOsdSvcIdPurge = os
  .route({
    method: 'POST',
    path: '/api/osd/{svc_id}/purge',
    tags: ['OSD'],
    description: '\n        Note: osd must be marked `down` before removal.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ svc_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOsdSvcIdReweight = os
  .route({
    method: 'POST',
    path: '/api/osd/{svc_id}/reweight',
    tags: ['OSD'],
    description:
      '\n        Reweights the OSD temporarily.\n\n        Note that ‘ceph osd reweight’ is not a persistent setting. When an OSD\n        gets marked out, the osd weight will be set to 0. When it gets marked\n        in again, the weight will be changed to 1.\n\n        Because of this ‘ceph osd reweight’ is a temporary solution. You should\n        only use it to keep your cluster running while you’re ordering more\n        hardware.\n\n        - Craig Lewis (https://www.mail-archive.com/ceph-users@lists.ceph.com/msg10964.html)\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ svc_id: z.string(), weight: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOsdSvcIdScrub = os
  .route({
    method: 'POST',
    path: '/api/osd/{svc_id}/scrub',
    tags: ['OSD'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ svc_id: z.string(), deep: z.stringbool().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdSmart = os
  .route({ method: 'GET', path: '/api/osd/{svc_id}/smart', tags: ['OSD'] })
  .input(z.object({ svc_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCounters = os
  .route({
    method: 'GET',
    path: '/api/perf_counters',
    tags: ['PerfCounters'],
    summary: 'Display Perf Counters',
  })
  .output(
    z.object({
      'mon.a': z
        .object({
          '.cache_bytes': z
            .object({
              description: z.string().meta({ description: '' }),
              nick: z.string().meta({ description: '' }),
              priority: z.int().meta({ description: '' }),
              type: z.int().meta({ description: '' }),
              units: z.int().meta({ description: '' }),
              value: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
        })
        .meta({ description: 'Service ID' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMdsServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mds/{service_id}', tags: ['MdsPerfCounter'] })
  .input(z.object({ service_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMgrServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mgr/{service_id}', tags: ['MgrPerfCounter'] })
  .input(z.object({ service_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMonServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mon/{service_id}', tags: ['MonPerfCounter'] })
  .input(z.object({ service_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersOsdServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/osd/{service_id}', tags: ['OsdPerfCounter'] })
  .input(z.object({ service_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersRbdMirrorServiceId = os
  .route({
    method: 'GET',
    path: '/api/perf_counters/rbd-mirror/{service_id}',
    tags: ['RgwMirrorPerfCounter'],
  })
  .input(z.object({ service_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersRgwServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/rgw/{service_id}', tags: ['RgwPerfCounter'] })
  .input(z.object({ service_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersTcmuRunnerServiceId = os
  .route({
    method: 'GET',
    path: '/api/perf_counters/tcmu-runner/{service_id}',
    tags: ['TcmuRunnerPerfCounter'],
  })
  .input(z.object({ service_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPool = os
  .route({ method: 'GET', path: '/api/pool', tags: ['Pool'], summary: 'Display Pool List' })
  .input(
    z.object({
      attrs: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      stats: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        application_metadata: z.array(z.string()).meta({ description: '' }).exactOptional(),
        auid: z.int().meta({ description: '' }).exactOptional(),
        cache_min_evict_age: z.int().meta({ description: '' }).exactOptional(),
        cache_min_flush_age: z.int().meta({ description: '' }).exactOptional(),
        cache_mode: z.string().meta({ description: '' }).exactOptional(),
        cache_target_dirty_high_ratio_micro: z.int().meta({ description: '' }).exactOptional(),
        cache_target_dirty_ratio_micro: z.int().meta({ description: '' }).exactOptional(),
        cache_target_full_ratio_micro: z.int().meta({ description: '' }).exactOptional(),
        create_time: z.string().meta({ description: '' }).exactOptional(),
        crush_rule: z.string().meta({ description: '' }).exactOptional(),
        erasure_code_profile: z.string().meta({ description: '' }).exactOptional(),
        expected_num_objects: z.int().meta({ description: '' }).exactOptional(),
        fast_read: z.boolean().meta({ description: '' }).exactOptional(),
        flags: z.int().meta({ description: '' }).exactOptional(),
        flags_names: z.string().meta({ description: 'flags name' }).exactOptional(),
        grade_table: z.array(z.string()).meta({ description: '' }).exactOptional(),
        hit_set_count: z.int().meta({ description: '' }).exactOptional(),
        hit_set_grade_decay_rate: z.int().meta({ description: '' }).exactOptional(),
        hit_set_params: z
          .object({ type: z.string().meta({ description: '' }) })
          .meta({ description: '' })
          .exactOptional(),
        hit_set_period: z.int().meta({ description: '' }).exactOptional(),
        hit_set_search_last_n: z.int().meta({ description: '' }).exactOptional(),
        last_change: z.string().meta({ description: '' }).exactOptional(),
        last_force_op_resend: z.string().meta({ description: '' }).exactOptional(),
        last_force_op_resend_preluminous: z.string().meta({ description: '' }).exactOptional(),
        last_force_op_resend_prenautilus: z.string().meta({ description: '' }).exactOptional(),
        last_pg_merge_meta: z
          .object({
            last_epoch_clean: z.int().meta({ description: '' }),
            last_epoch_started: z.int().meta({ description: '' }),
            ready_epoch: z.int().meta({ description: '' }),
            source_pgid: z.string().meta({ description: '' }),
            source_version: z.string().meta({ description: '' }),
            target_version: z.string().meta({ description: '' }),
          })
          .meta({ description: '' })
          .exactOptional(),
        min_read_recency_for_promote: z.int().meta({ description: '' }).exactOptional(),
        min_size: z.int().meta({ description: '' }).exactOptional(),
        min_write_recency_for_promote: z.int().meta({ description: '' }).exactOptional(),
        object_hash: z.int().meta({ description: '' }).exactOptional(),
        options: z
          .object({
            pg_num_max: z.int().meta({ description: '' }),
            pg_num_min: z.int().meta({ description: '' }),
          })
          .meta({ description: '' })
          .exactOptional(),
        pg_autoscale_mode: z.string().meta({ description: '' }).exactOptional(),
        pg_num: z.int().meta({ description: '' }).exactOptional(),
        pg_num_pending: z.int().meta({ description: '' }).exactOptional(),
        pg_num_target: z.int().meta({ description: '' }).exactOptional(),
        pg_placement_num: z.int().meta({ description: '' }).exactOptional(),
        pg_placement_num_target: z.int().meta({ description: '' }).exactOptional(),
        pool: z.int().meta({ description: 'pool id' }).exactOptional(),
        pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
        pool_snaps: z.array(z.string()).meta({ description: '' }).exactOptional(),
        quota_max_bytes: z.int().meta({ description: '' }).exactOptional(),
        quota_max_objects: z.int().meta({ description: '' }).exactOptional(),
        read_tier: z.int().meta({ description: '' }).exactOptional(),
        removed_snaps: z.array(z.string()).meta({ description: '' }).exactOptional(),
        size: z.int().meta({ description: 'pool size' }).exactOptional(),
        snap_epoch: z.int().meta({ description: '' }).exactOptional(),
        snap_mode: z.string().meta({ description: '' }).exactOptional(),
        snap_seq: z.int().meta({ description: '' }).exactOptional(),
        stripe_width: z.int().meta({ description: '' }).exactOptional(),
        target_max_bytes: z.int().meta({ description: '' }).exactOptional(),
        target_max_objects: z.int().meta({ description: '' }).exactOptional(),
        tier_of: z.int().meta({ description: '' }).exactOptional(),
        tiers: z.array(z.string()).meta({ description: '' }).exactOptional(),
        type: z.string().meta({ description: 'type of pool' }).exactOptional(),
        use_gmt_hitset: z.boolean().meta({ description: '' }).exactOptional(),
        write_tier: z.int().meta({ description: '' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPool = os
  .route({
    method: 'POST',
    path: '/api/pool',
    tags: ['Pool'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ pool: z.string().default('rbd-mirror').exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPoolPoolName = os
  .route({ method: 'GET', path: '/api/pool/{pool_name}', tags: ['Pool'] })
  .input(
    z.object({
      pool_name: z.string(),
      attrs: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      stats: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPoolPoolName = os
  .route({
    method: 'PUT',
    path: '/api/pool/{pool_name}',
    tags: ['Pool'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      application_metadata: z.string().exactOptional(),
      configuration: z.string().exactOptional(),
      flags: z.string().exactOptional(),
      rbd_mirroring: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPoolPoolName = os
  .route({
    method: 'DELETE',
    path: '/api/pool/{pool_name}',
    tags: ['Pool'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ pool_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPoolPoolNameConfiguration = os
  .route({ method: 'GET', path: '/api/pool/{pool_name}/configuration', tags: ['Pool'] })
  .input(z.object({ pool_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPoolPoolNameMigrate = os
  .route({
    method: 'POST',
    path: '/api/pool/{pool_name}/migrate',
    tags: ['Pool'],
    description:
      "\n        Migrate a pool to a new pool with the given parameters while keeping the\n        same name. Accepts the same parameters as pool creation; any parameter\n        left unset keeps its default. See the 'osd pool migrate' mon command.\n        ",
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      pool_name: z.string(),
      autoscale_mode: z.string().exactOptional(),
      bulk: z.string().exactOptional(),
      crimson: z.string().exactOptional(),
      enable_ec_optimizations: z.string().exactOptional(),
      erasure_code_profile: z.string().exactOptional(),
      expected_num_objects: z.int().exactOptional(),
      force_pg_limit: z.string().exactOptional(),
      pg_num: z.int().exactOptional(),
      pg_num_max: z.int().exactOptional(),
      pg_num_min: z.int().exactOptional(),
      pgp_num: z.int().exactOptional(),
      pool_type: z.string().exactOptional(),
      rule: z.string().exactOptional(),
      size: z.int().exactOptional(),
      target_size_bytes: z.int().exactOptional(),
      target_size_ratio: z.int().exactOptional(),
      yes_i_really_mean_it: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheus = os
  .route({ method: 'GET', path: '/api/prometheus', tags: ['Prometheus'] })
  .input(z.object({ cluster_filter: z.stringbool().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusAlertgroup = os
  .route({ method: 'GET', path: '/api/prometheus/alertgroup', tags: ['Prometheus'] })
  .input(z.object({ cluster_filter: z.stringbool().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusData = os
  .route({ method: 'GET', path: '/api/prometheus/data', tags: ['Prometheus'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusNotifications = os
  .route({
    method: 'GET',
    path: '/api/prometheus/notifications',
    tags: ['PrometheusNotifications'],
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusPrometheusQueryData = os
  .route({ method: 'GET', path: '/api/prometheus/prometheus_query_data', tags: ['Prometheus'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPrometheusRemoveRemoteWrite = os
  .route({
    method: 'PUT',
    path: '/api/prometheus/remove_remote_write',
    tags: ['Prometheus'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ url: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusRules = os
  .route({ method: 'GET', path: '/api/prometheus/rules', tags: ['Prometheus'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPrometheusSetRemoteWrite = os
  .route({
    method: 'PUT',
    path: '/api/prometheus/set_remote_write',
    tags: ['Prometheus'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ remote_write_allowed_metrics: z.string(), remote_write_url: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPrometheusSilence = os
  .route({
    method: 'POST',
    path: '/api/prometheus/silence',
    tags: ['Prometheus'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPrometheusSilenceSId = os
  .route({
    method: 'DELETE',
    path: '/api/prometheus/silence/{s_id}',
    tags: ['Prometheus'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ s_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusSilences = os
  .route({ method: 'GET', path: '/api/prometheus/silences', tags: ['Prometheus'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccounts = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts',
    tags: ['RgwUserAccounts'],
    description:
      "\n        List all account ids or all detailed account info based on the 'detailed' query parameter.\n\n        - If detailed=True, returns detailed account info.\n        - If detailed=False, returns only account ids.\n        ",
  })
  .input(
    z.object({
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      detailed: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwAccounts = os
  .route({
    method: 'POST',
    path: '/api/rgw/accounts',
    tags: ['RgwUserAccounts'],
    summary: 'Update RGW account info',
    description:
      '\n        Create an account\n\n        :param account_name: Account name\n        :return: Returns account resource.\n        :rtype: Dict[str, Any]\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      account_name: z.string().meta({ description: 'Account name' }),
      daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
      email: z.string().meta({ description: 'Email' }).exactOptional(),
      max_access_keys: z.int().meta({ description: 'Max access keys' }).exactOptional(),
      max_buckets: z.int().meta({ description: 'Max buckets' }).exactOptional(),
      max_group: z.int().meta({ description: 'Max groups' }).exactOptional(),
      max_roles: z.int().meta({ description: 'Max roles' }).exactOptional(),
      max_users: z.int().meta({ description: 'Max users' }).exactOptional(),
      tenant: z.string().meta({ description: 'Tenant' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsExists = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/exists',
    tags: ['RgwUserAccounts'],
    summary: 'Check if account name exists',
    description:
      '\n        Check if an account with the given name exists\n        Returns True if account exists, False otherwise\n        ',
  })
  .input(
    z.object({
      account_name: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}',
    tags: ['RgwUserAccounts'],
    summary: 'Get RGW Account by id',
    description: '\n        Get an account by account id\n        ',
  })
  .input(
    z.object({
      account_id: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwAccountsAccountId = os
  .route({
    method: 'PUT',
    path: '/api/rgw/accounts/{account_id}',
    tags: ['RgwUserAccounts'],
    summary: 'Update RGW account info',
    description:
      '\n        Modifies an account\n\n        :param account_id: Account identifier\n        :return: Returns modified account resource.\n        :rtype: Dict[str, Any]\n        ',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      account_id: z.string(),
      account_name: z.string().meta({ description: 'Account name' }),
      daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
      email: z.string().meta({ description: 'Email' }).exactOptional(),
      max_access_keys: z.int().meta({ description: 'Max access keys' }).exactOptional(),
      max_buckets: z.int().meta({ description: 'Max buckets' }).exactOptional(),
      max_group: z.int().meta({ description: 'Max groups' }).exactOptional(),
      max_roles: z.int().meta({ description: 'Max roles' }).exactOptional(),
      max_users: z.int().meta({ description: 'Max users' }).exactOptional(),
      tenant: z.string().meta({ description: 'Tenant' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwAccountsAccountId = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/accounts/{account_id}',
    tags: ['RgwUserAccounts'],
    summary: 'Delete RGW Account',
    description:
      '\n        Removes an account\n\n        :param account_id: account identifier\n        :return: None.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      account_id: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwAccountsAccountIdQuota = os
  .route({
    method: 'PUT',
    path: '/api/rgw/accounts/{account_id}/quota',
    tags: ['RgwUserAccounts'],
    summary: 'Set RGW Account/Bucket quota',
    description:
      "\n        Modifies quota\n\n        :param account_id: Account identifier\n        :param quota_type: 'account' or 'bucket'\n        :return: Returns modified quota.\n        :rtype: Dict[str, Any]\n        ",
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      account_id: z.string(),
      enabled: z.string(),
      max_objects: z.string().meta({ description: 'Max objects' }),
      max_size: z.string().meta({ description: 'Max size' }),
      quota_type: z.string().meta({ description: 'Quota type' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwAccountsAccountIdQuotaStatus = os
  .route({
    method: 'PUT',
    path: '/api/rgw/accounts/{account_id}/quota/status',
    tags: ['RgwUserAccounts'],
    summary: 'Enable/Disable RGW Account/Bucket quota',
    description:
      "\n        Enable/Disable quota\n\n        :param account_id: Account identifier\n        :param quota_type: 'account' or 'bucket'\n        :param quota_status: 'enable' or 'disable'\n        :return: Returns modified quota.\n        :rtype: Dict[str, Any]\n        ",
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      account_id: z.string(),
      quota_status: z.string().meta({ description: 'Quota status' }),
      quota_type: z.string().meta({ description: 'Quota type' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRoles = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles',
    tags: ['RGW'],
    summary: 'List RGW roles',
  })
  .input(
    z.object({
      account_id: z.preprocess(
        (val) => (val === '' ? undefined : val),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwAccountsAccountIdRoles = os
  .route({
    method: 'POST',
    path: '/api/rgw/accounts/{account_id}/roles',
    tags: ['RGW'],
    summary: 'Create RGW role',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      account_id: z.preprocess(
        (val) => (val === '' ? undefined : val),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      ),
      role_assume_policy_doc: z.string().default('').exactOptional(),
      role_name: z.string().default('').exactOptional(),
      role_path: z.string().default('').exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwAccountsAccountIdRoles = os
  .route({
    method: 'PUT',
    path: '/api/rgw/accounts/{account_id}/roles',
    tags: ['RGW'],
    summary: 'Edit RGW role',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      account_id: z.preprocess(
        (val) => (val === '' ? undefined : val),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      ),
      max_session_duration: z.string(),
      role_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRolesRoleName = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}',
    tags: ['RGW'],
    summary: 'Get RGW role',
  })
  .input(
    z.object({
      role_name: z.string(),
      account_id: z.preprocess(
        (val) => (val === '' ? undefined : val),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwAccountsAccountIdRolesRoleName = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}',
    tags: ['RGW'],
    summary: 'Delete RGW role',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      role_name: z.string(),
      account_id: z.preprocess(
        (val) => (val === '' ? undefined : val),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRolesRoleNamePolicy = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}/policy',
    tags: ['RgwRolePolicy'],
    summary: 'List RGW role policies',
    description:
      '\n        List all permission policy names attached to the specified role.\n        ',
  })
  .input(z.object({ role_name: z.string(), account_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwAccountsAccountIdRolesRoleNamePolicy = os
  .route({
    method: 'POST',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}/policy',
    tags: ['RgwRolePolicy'],
    summary: 'Attach RGW role policy',
    description: '\n        Attach a permission policy document to the specified role.\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      role_name: z.string(),
      account_id: z.string(),
      policy_doc: z.string().meta({ description: 'Policy document JSON' }),
      policy_name: z.string().meta({ description: 'Policy name' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}/policy/{policy_name}',
    tags: ['RgwRolePolicy'],
    summary: 'Get RGW role policy document',
    description: '\n        Get policy document for the specified role policy.\n        ',
  })
  .input(z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}/policy/{policy_name}',
    tags: ['RgwRolePolicy'],
    summary: 'Delete RGW role policy',
    description: '\n        Delete/Detach a permission policy from the specified role.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucket = os
  .route({ method: 'GET', path: '/api/rgw/bucket', tags: ['RgwBucket'] })
  .input(
    z.object({
      stats: z.stringbool().exactOptional(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      uid: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwBucket = os
  .route({
    method: 'POST',
    path: '/api/rgw/bucket',
    tags: ['RgwBucket'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      bucket: z.string(),
      bucket_policy: z.string().exactOptional(),
      canned_acl: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
      encryption_state: z.string().default('false').exactOptional(),
      encryption_type: z.string().exactOptional(),
      key_id: z.string().exactOptional(),
      lock_enabled: z.string().default('false').exactOptional(),
      lock_mode: z.string().exactOptional(),
      lock_retention_period_days: z.string().exactOptional(),
      lock_retention_period_years: z.string().exactOptional(),
      placement_target: z.string().exactOptional(),
      replication: z.string().default('false').exactOptional(),
      tags: z.string().exactOptional(),
      uid: z.string(),
      zonegroup: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwBucketDeleteEncryption = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/bucket/deleteEncryption',
    tags: ['RgwBucket'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      bucket_name: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      owner: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketGetEncryption = os
  .route({ method: 'GET', path: '/api/rgw/bucket/getEncryption', tags: ['RgwBucket'] })
  .input(
    z.object({
      bucket_name: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      owner: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketGetEncryptionConfig = os
  .route({ method: 'GET', path: '/api/rgw/bucket/getEncryptionConfig', tags: ['RgwBucket'] })
  .input(
    z.object({
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      owner: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketLifecycle = os
  .route({ method: 'GET', path: '/api/rgw/bucket/lifecycle', tags: ['RgwBucket'] })
  .input(
    z.object({
      bucket_name: z.string().exactOptional(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      owner: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      tenant: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketLifecycle = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/lifecycle',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      bucket_name: z.string().default('').exactOptional(),
      daemon_name: z.string().exactOptional(),
      lifecycle: z.string().default('').exactOptional(),
      owner: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketNotification = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/notification',
    tags: ['RgwBucket'],
    summary: 'Get the bucket notification',
  })
  .input(
    z.object({
      bucket_name: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      owner: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketNotification = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/notification',
    tags: ['RgwBucket'],
    summary: 'Create or update the bucket notification',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      bucket_name: z.string(),
      daemon_name: z.string().exactOptional(),
      notification: z.string().default('').exactOptional(),
      owner: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwBucketNotification = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/bucket/notification',
    tags: ['RgwBucket'],
    summary: 'Delete the bucket notification',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      bucket_name: z.string(),
      notification_id: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      owner: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/ratelimit',
    tags: ['RgwBucket'],
    summary: 'Get the bucket global rate limit',
  })
  .input(
    z.object({
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketSetEncryptionConfig = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/setEncryptionConfig',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      config: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
      encryption_type: z.string().exactOptional(),
      kms_provider: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketBucket = os
  .route({ method: 'GET', path: '/api/rgw/bucket/{bucket}', tags: ['RgwBucket'] })
  .input(
    z.object({
      bucket: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketBucket = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/{bucket}',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      bucket: z.string(),
      bucket_id: z.string(),
      bucket_policy: z.string().exactOptional(),
      canned_acl: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
      encryption_state: z.string().default('false').exactOptional(),
      encryption_type: z.string().exactOptional(),
      key_id: z.string().exactOptional(),
      lifecycle: z.string().exactOptional(),
      lock_mode: z.string().exactOptional(),
      lock_retention_period_days: z.string().exactOptional(),
      lock_retention_period_years: z.string().exactOptional(),
      mfa_delete: z.string().exactOptional(),
      mfa_token_pin: z.string().exactOptional(),
      mfa_token_serial: z.string().exactOptional(),
      replication: z.string().exactOptional(),
      tags: z.string().exactOptional(),
      uid: z.string().exactOptional(),
      versioning_state: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwBucketBucket = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/bucket/{bucket}',
    tags: ['RgwBucket'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      bucket: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketUidRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/{uid}/ratelimit',
    tags: ['RgwBucket'],
    summary: 'Get the bucket rate limit',
  })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketUidRatelimit = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/{uid}/ratelimit',
    tags: ['RgwBucket'],
    summary: 'Update the bucket rate limit',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z.string().exactOptional(),
      enabled: z.string(),
      max_read_bytes: z.string(),
      max_read_ops: z.string(),
      max_write_bytes: z.string(),
      max_write_ops: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwDaemon = os
  .route({
    method: 'GET',
    path: '/api/rgw/daemon',
    tags: ['RgwDaemon'],
    summary: 'Display RGW Daemons',
  })
  .output(
    z.array(
      z.object({
        http_port: z.int().meta({ description: 'HTTP Port' }).exactOptional(),
        id: z.string().meta({ description: 'Daemon ID' }).exactOptional(),
        port: z.int().meta({ description: 'Port' }).exactOptional(),
        server_hostname: z.string().meta({ description: '' }).exactOptional(),
        version: z.string().meta({ description: 'Ceph Version' }).exactOptional(),
        zone_name: z.string().meta({ description: 'Zone' }).exactOptional(),
        zonegroup_name: z.string().meta({ description: 'Zone Group' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwDaemonSetMultisiteConfig = os
  .route({
    method: 'PUT',
    path: '/api/rgw/daemon/set_multisite_config',
    tags: ['RgwDaemon'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      daemon_name: z.string().exactOptional(),
      realm_name: z.string().exactOptional(),
      zone_name: z.string().exactOptional(),
      zonegroup_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwDaemonSvcId = os
  .route({ method: 'GET', path: '/api/rgw/daemon/{svc_id}', tags: ['RgwDaemon'] })
  .input(z.object({ svc_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwMultisiteSyncFlow = os
  .route({
    method: 'PUT',
    path: '/api/rgw/multisite/sync-flow',
    tags: ['RgwMultisite'],
    summary: 'Create or update the sync flow',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      bucket_name: z.string().default('').exactOptional(),
      daemon_name: z.string().default('').exactOptional(),
      destination_zone: z.string().exactOptional(),
      flow_id: z.string(),
      flow_type: z.string(),
      group_id: z.string(),
      source_zone: z.string().exactOptional(),
      zones: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/multisite/sync-flow/{flow_id}/{flow_type}/{group_id}',
    tags: ['RgwMultisite'],
    summary: 'Remove the sync flow',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      flow_id: z.string(),
      flow_type: z.string(),
      group_id: z.string(),
      source_zone: z.string().exactOptional(),
      destination_zone: z.string().exactOptional(),
      zones: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      bucket_name: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwMultisiteSyncPipe = os
  .route({
    method: 'PUT',
    path: '/api/rgw/multisite/sync-pipe',
    tags: ['RgwMultisite'],
    summary: 'Create or update the sync pipe',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      bucket_name: z.string().default('').exactOptional(),
      daemon_name: z.string().default('').exactOptional(),
      destination_bucket: z.string().default('').exactOptional(),
      destination_zones: z.string(),
      group_id: z.string(),
      mode: z.string().default('').exactOptional(),
      pipe_id: z.string(),
      source_bucket: z.string().default('').exactOptional(),
      source_zones: z.string(),
      user: z.string().default('').exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwMultisiteSyncPipeGroupIdPipeId = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/multisite/sync-pipe/{group_id}/{pipe_id}',
    tags: ['RgwMultisite'],
    summary: 'Remove the sync pipe',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      group_id: z.string(),
      pipe_id: z.string(),
      source_zones: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      destination_zones: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      bucket_name: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncPolicy = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync-policy',
    tags: ['RgwMultisite'],
    summary: 'Get the sync policy',
  })
  .input(
    z.object({
      bucket_name: z.string().exactOptional(),
      zonegroup_name: z.string().exactOptional(),
      all_policy: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      daemon_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwMultisiteSyncPolicyGroup = os
  .route({
    method: 'POST',
    path: '/api/rgw/multisite/sync-policy-group',
    tags: ['RgwMultisite'],
    summary: 'Create the sync policy group',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      bucket_name: z.string().default('').exactOptional(),
      daemon_name: z.string().default('').exactOptional(),
      group_id: z.string(),
      status: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwMultisiteSyncPolicyGroup = os
  .route({
    method: 'PUT',
    path: '/api/rgw/multisite/sync-policy-group',
    tags: ['RgwMultisite'],
    summary: 'Update the sync policy group',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      bucket_name: z.string().default('').exactOptional(),
      daemon_name: z.string().default('').exactOptional(),
      group_id: z.string(),
      status: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncPolicyGroupGroupId = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync-policy-group/{group_id}',
    tags: ['RgwMultisite'],
    summary: 'Get the sync policy group',
  })
  .input(
    z.object({
      group_id: z.string(),
      bucket_name: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwMultisiteSyncPolicyGroupGroupId = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/multisite/sync-policy-group/{group_id}',
    tags: ['RgwMultisite'],
    summary: 'Remove the sync policy group',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      group_id: z.string(),
      bucket_name: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncStatus = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync_status',
    tags: ['RgwMultisite'],
    summary: 'Get the sync status',
  })
  .input(
    z.object({
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealm = os
  .route({ method: 'GET', path: '/api/rgw/realm', tags: ['RgwRealm'] })
  .input(
    z.object({
      replicable: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwRealm = os
  .route({
    method: 'POST',
    path: '/api/rgw/realm',
    tags: ['RgwRealm'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ default: z.string(), realm_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmGetAllRealmsInfo = os
  .route({ method: 'GET', path: '/api/rgw/realm/get_all_realms_info', tags: ['RgwRealm'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmGetRealmTokens = os
  .route({ method: 'GET', path: '/api/rgw/realm/get_realm_tokens', tags: ['RgwRealm'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwRealmImportRealmToken = os
  .route({
    method: 'POST',
    path: '/api/rgw/realm/import_realm_token',
    tags: ['RgwRealm'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      placement_spec: z.string().exactOptional(),
      port: z.string(),
      realm_token: z.string(),
      tier_type: z.string().exactOptional(),
      zone_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmRealmName = os
  .route({ method: 'GET', path: '/api/rgw/realm/{realm_name}', tags: ['RgwRealm'] })
  .input(z.object({ realm_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwRealmRealmName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/realm/{realm_name}',
    tags: ['RgwRealm'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      realm_name: z.string(),
      default: z.string().default('').exactOptional(),
      new_realm_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwRealmRealmName = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/realm/{realm_name}',
    tags: ['RgwRealm'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ realm_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwSite = os
  .route({ method: 'GET', path: '/api/rgw/site', tags: ['RgwSite'] })
  .input(
    z.object({
      query: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwTopic = os
  .route({
    method: 'GET',
    path: '/api/rgw/topic',
    tags: ['RGW Topic Management'],
    summary: 'Get RGW Topic List',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwTopic = os
  .route({
    method: 'POST',
    path: '/api/rgw/topic',
    tags: ['RGW Topic Management'],
    summary: 'Create a new RGW Topic',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      ack_level: z.string().meta({ description: 'Amqp ack level' }).exactOptional(),
      amqp_exchange: z.string().meta({ description: 'Amqp exchange' }).exactOptional(),
      ca_location: z.string().meta({ description: 'Ca location' }).exactOptional(),
      cloud_events: z
        .string()
        .default('false')
        .meta({ description: 'Cloud events' })
        .exactOptional(),
      daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
      kafka_brokers: z.string().meta({ description: 'Kafka brokers' }).exactOptional(),
      max_retries: z.string().meta({ description: 'Max retries' }).exactOptional(),
      mechanism: z.string().meta({ description: 'Mechanism' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the topic' }),
      opaque_data: z.string().meta({ description: 'OpaqueData' }).exactOptional(),
      owner: z.string().meta({ description: 'Name of the owner' }).exactOptional(),
      persistent: z.boolean().default(false).meta({ description: 'Persistent' }).exactOptional(),
      policy: z.string().meta({ description: 'Policy' }).exactOptional(),
      push_endpoint: z.string().meta({ description: 'Push Endpoint' }).exactOptional(),
      retry_sleep_duration: z
        .string()
        .meta({ description: 'Retry sleep duration' })
        .exactOptional(),
      time_to_live: z.string().meta({ description: 'Time to live' }).exactOptional(),
      use_ssl: z.boolean().default(false).meta({ description: 'Use ssl' }).exactOptional(),
      verify_ssl: z.boolean().default(false).meta({ description: 'Verify ssl' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwTopicKey = os
  .route({
    method: 'GET',
    path: '/api/rgw/topic/{key}',
    tags: ['RGW Topic Management'],
    summary: 'Get RGW Topic',
  })
  .input(z.object({ key: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwTopicKey = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/topic/{key}',
    tags: ['RGW Topic Management'],
    summary: 'Delete RGW Topic',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ key: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUser = os
  .route({ method: 'GET', path: '/api/rgw/user', tags: ['RgwUser'], summary: 'Display RGW Users' })
  .input(
    z.object({
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      detailed: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({ list_of_users: z.array(z.string()).meta({ description: 'list of rgw users' }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwUser = os
  .route({
    method: 'POST',
    path: '/api/rgw/user',
    tags: ['RgwUser'],
    description: 'Create a new RGW user.',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      access_key: z.string().exactOptional(),
      account_id: z.int().exactOptional(),
      account_policies: z.int().exactOptional(),
      account_root_user: z.int().exactOptional(),
      daemon_name: z.string().exactOptional(),
      display_name: z.string(),
      email: z.string().exactOptional(),
      generate_key: z.string().exactOptional(),
      max_buckets: z.string().exactOptional(),
      secret_key: z.string().exactOptional(),
      suspended: z.string().exactOptional(),
      system: z.string().exactOptional(),
      uid: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserGetEmails = os
  .route({ method: 'GET', path: '/api/rgw/user/get_emails', tags: ['RgwUser'] })
  .input(
    z.object({
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/user/ratelimit',
    tags: ['RgwUser'],
    summary: 'Get the user global rate limit',
  })
  .input(
    z.object({
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUid = os
  .route({ method: 'GET', path: '/api/rgw/user/{uid}', tags: ['RgwUser'] })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      stats: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwUserUid = os
  .route({
    method: 'PUT',
    path: '/api/rgw/user/{uid}',
    tags: ['RgwUser'],
    description: 'Update an existing RGW user.',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      uid: z.string(),
      account_id: z.int().exactOptional(),
      account_policies: z.int().exactOptional(),
      account_root_user: z.int().exactOptional(),
      daemon_name: z.string().exactOptional(),
      display_name: z.string().exactOptional(),
      email: z.string().exactOptional(),
      max_buckets: z.string().exactOptional(),
      suspended: z.string().exactOptional(),
      system: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwUserUid = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/user/{uid}',
    tags: ['RgwUser'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwUserUidCapability = os
  .route({
    method: 'POST',
    path: '/api/rgw/user/{uid}/capability',
    tags: ['RgwUser'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z.string().exactOptional(),
      perm: z.string(),
      type: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwUserUidCapability = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/user/{uid}/capability',
    tags: ['RgwUser'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      uid: z.string(),
      type: z.string(),
      perm: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwUserUidKey = os
  .route({
    method: 'POST',
    path: '/api/rgw/user/{uid}/key',
    tags: ['RgwUser'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      uid: z.string(),
      access_key: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
      generate_key: z.string().default('true').exactOptional(),
      key_type: z.string().default('s3').exactOptional(),
      secret_key: z.string().exactOptional(),
      subuser: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwUserUidKey = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/user/{uid}/key',
    tags: ['RgwUser'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      uid: z.string(),
      key_type: z.string().exactOptional(),
      subuser: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      access_key: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUidQuota = os
  .route({ method: 'GET', path: '/api/rgw/user/{uid}/quota', tags: ['RgwUser'] })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwUserUidQuota = os
  .route({
    method: 'PUT',
    path: '/api/rgw/user/{uid}/quota',
    tags: ['RgwUser'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z.string().exactOptional(),
      enabled: z.string(),
      max_objects: z.string(),
      max_size_kb: z.int(),
      quota_type: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUidRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/user/{uid}/ratelimit',
    tags: ['RgwUser'],
    summary: 'Get the user rate limit',
  })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwUserUidRatelimit = os
  .route({
    method: 'PUT',
    path: '/api/rgw/user/{uid}/ratelimit',
    tags: ['RgwUser'],
    summary: 'Update the user rate limit',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      uid: z.string(),
      daemon_name: z.string().exactOptional(),
      enabled: z.boolean().default(false).exactOptional(),
      max_read_bytes: z.int().default(0).exactOptional(),
      max_read_ops: z.int().default(0).exactOptional(),
      max_write_bytes: z.int().default(0).exactOptional(),
      max_write_ops: z.int().default(0).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwUserUidSubuser = os
  .route({
    method: 'POST',
    path: '/api/rgw/user/{uid}/subuser',
    tags: ['RgwUser'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      uid: z.string(),
      access: z.string(),
      access_key: z.string().exactOptional(),
      daemon_name: z.string().exactOptional(),
      generate_secret: z.string().default('true').exactOptional(),
      key_type: z.string().default('s3').exactOptional(),
      secret_key: z.string().exactOptional(),
      subuser: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwUserUidSubuserSubuser = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/user/{uid}/subuser/{subuser}',
    tags: ['RgwUser'],
    description:
      '\n        :param purge_keys: Set to False to do not purge the keys.\n                           Note, this only works for s3 subusers.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      uid: z.string(),
      subuser: z.string(),
      purge_keys: z.string().exactOptional(),
      daemon_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZone = os
  .route({ method: 'GET', path: '/api/rgw/zone', tags: ['RgwZone'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwZone = os
  .route({
    method: 'POST',
    path: '/api/rgw/zone',
    tags: ['RgwZone'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      access_key: z.string().exactOptional(),
      default: z.boolean().default(false).exactOptional(),
      master: z.boolean().default(false).exactOptional(),
      secret_key: z.string().exactOptional(),
      sync_from: z.string().default('').exactOptional(),
      sync_from_all: z.string().default('').exactOptional(),
      tier_type: z.string().default('').exactOptional(),
      zone_endpoints: z.string().exactOptional(),
      zone_name: z.string(),
      zonegroup_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneCreateSystemUser = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/create_system_user',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ userName: z.string(), zoneName: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetAllZonesInfo = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_all_zones_info', tags: ['RgwZone'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetPoolNames = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_pool_names', tags: ['RgwZone'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetUserList = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_user_list', tags: ['RgwZone'] })
  .input(
    z.object({
      zoneName: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      realmName: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwZoneStorageClass = os
  .route({
    method: 'POST',
    path: '/api/rgw/zone/storage-class',
    tags: ['RgwZone'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      compression: z.string().default('').exactOptional(),
      data_pool: z.string(),
      placement_target: z.string(),
      storage_class: z.string(),
      zone_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneStorageClass = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/storage-class',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      compression: z.string().default('').exactOptional(),
      data_pool: z.string(),
      placement_target: z.string(),
      storage_class: z.string(),
      zone_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneZoneName = os
  .route({ method: 'GET', path: '/api/rgw/zone/{zone_name}', tags: ['RgwZone'] })
  .input(z.object({ zone_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneZoneName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/{zone_name}',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      zone_name: z.string(),
      access_key: z.string().default('').exactOptional(),
      compression: z.string().default('').exactOptional(),
      data_extra_pool: z.string().default('').exactOptional(),
      data_pool: z.string().default('').exactOptional(),
      data_pool_class: z.string().default('').exactOptional(),
      default: z.string().default('').exactOptional(),
      index_pool: z.string().default('').exactOptional(),
      master: z.string().default('').exactOptional(),
      new_zone_name: z.string(),
      placement_target: z.string().default('').exactOptional(),
      secret_key: z.string().default('').exactOptional(),
      storage_class: z.string().default('').exactOptional(),
      sync_from: z.string().default('').exactOptional(),
      sync_from_all: z.string().default('').exactOptional(),
      sync_from_rm: z.string().default('').exactOptional(),
      tier_type: z.string().default('').exactOptional(),
      zone_endpoints: z.string().default('').exactOptional(),
      zonegroup_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwZoneZoneName = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/zone/{zone_name}',
    tags: ['RgwZone'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      zone_name: z.string(),
      delete_pools: z.string(),
      pools: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      zonegroup_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      realm_name: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroup = os
  .route({ method: 'GET', path: '/api/rgw/zonegroup', tags: ['RgwZonegroup'] })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwZonegroup = os
  .route({
    method: 'POST',
    path: '/api/rgw/zonegroup',
    tags: ['RgwZonegroup'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      default: z.string().exactOptional(),
      master: z.string().exactOptional(),
      realm_name: z.string(),
      zonegroup_endpoints: z.string().exactOptional(),
      zonegroup_name: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupGetAllZonegroupsInfo = os
  .route({
    method: 'GET',
    path: '/api/rgw/zonegroup/get_all_zonegroups_info',
    tags: ['RgwZonegroup'],
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId = os
  .route({
    method: 'GET',
    path: '/api/rgw/zonegroup/get_placement_target_by_placement_id/{placement_id}',
    tags: ['RgwZonegroup'],
  })
  .input(z.object({ placement_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwZonegroupStorageClass = os
  .route({
    method: 'POST',
    path: '/api/rgw/zonegroup/storage-class',
    tags: ['RgwZonegroup'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZonegroupStorageClass = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zonegroup/storage-class',
    tags: ['RgwZonegroup'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwZonegroupStorageClassPlacementIdStorageClass = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/zonegroup/storage-class/{placement_id}/{storage_class}',
    tags: ['RgwZonegroup'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      placement_id: z.string(),
      storage_class: z.string(),
      zone_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupZonegroupName = os
  .route({ method: 'GET', path: '/api/rgw/zonegroup/{zonegroup_name}', tags: ['RgwZonegroup'] })
  .input(z.object({ zonegroup_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZonegroupZonegroupName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zonegroup/{zonegroup_name}',
    tags: ['RgwZonegroup'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      zonegroup_name: z.string(),
      add_zones: z.string().exactOptional(),
      default: z.string().default('').exactOptional(),
      master: z.string().default('').exactOptional(),
      new_zonegroup_name: z.string(),
      placement_targets: z.string().exactOptional(),
      realm_name: z.string(),
      remove_zones: z.string().exactOptional(),
      zonegroup_endpoints: z.string().default('').exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwZonegroupZonegroupName = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/zonegroup/{zonegroup_name}',
    tags: ['RgwZonegroup'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(
    z.object({
      zonegroup_name: z.string(),
      delete_pools: z.string(),
      pools: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      realm_name: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRole = os
  .route({ method: 'GET', path: '/api/role', tags: ['Role'], summary: 'Display Role list' })
  .output(
    z.array(
      z.object({
        description: z.string().meta({ description: 'Role Descriptions' }).exactOptional(),
        name: z.string().meta({ description: 'Role Name' }).exactOptional(),
        scopes_permissions: z
          .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
          .meta({ description: '' })
          .exactOptional(),
        system: z.boolean().meta({ description: '' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRole = os
  .route({
    method: 'POST',
    path: '/api/role',
    tags: ['Role'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      description: z.string().exactOptional(),
      name: z.string().exactOptional(),
      scopes_permissions: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRoleName = os
  .route({ method: 'GET', path: '/api/role/{name}', tags: ['Role'] })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRoleName = os
  .route({
    method: 'PUT',
    path: '/api/role/{name}',
    tags: ['Role'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      name: z.string(),
      description: z.string().exactOptional(),
      scopes_permissions: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRoleName = os
  .route({
    method: 'DELETE',
    path: '/api/role/{name}',
    tags: ['Role'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRoleNameClone = os
  .route({
    method: 'POST',
    path: '/api/role/{name}/clone',
    tags: ['Role'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ name: z.string(), new_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiService = os
  .route({ method: 'GET', path: '/api/service', tags: ['Service'] })
  .input(
    z.object({
      service_name: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiService = os
  .route({
    method: 'POST',
    path: '/api/service',
    tags: ['Service'],
    description:
      "\n        :param service_spec: The service specification as JSON.\n        :param service_name: The service name, e.g. 'alertmanager'.\n        :return: None\n        ",
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ service_name: z.string(), service_spec: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceCertificate = os
  .route({
    method: 'GET',
    path: '/api/service/certificate',
    tags: ['Service'],
    summary: 'List All Certificates',
    description:
      "\n        List all certificates configured in the cluster.\n\n        This endpoint returns a list of all certificates managed by certmgr,\n        including both user-provided and cephadm-signed certificates.\n\n        :param status: Filter by certificate status. Valid values: 'expired',\n            'expiring', 'valid', 'invalid'\n        :param scope: Filter by certificate scope. Valid values: 'SERVICE',\n            'HOST', 'GLOBAL'\n        :param service_type: Filter by service type. Supports wildcards\n            (e.g., 'rgw*')\n        :param include_cephadm_signed: If True, include cephadm-signed certificates.\n            If False (default), only user-provided certificates are returned.\n        :return: List of certificate objects with their details\n        ",
  })
  .input(
    z.object({
      status: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      scope: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      service_type: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      include_cephadm_signed: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        cert_name: z.string().meta({ description: 'Certificate name' }).exactOptional(),
        common_name: z
          .string()
          .meta({ description: 'Certificate common name (CN)' })
          .exactOptional(),
        days_to_expiration: z
          .int()
          .meta({ description: 'Days remaining until expiration' })
          .exactOptional(),
        expiry_date: z
          .string()
          .meta({ description: 'Certificate expiration date' })
          .exactOptional(),
        issuer: z
          .string()
          .meta({ description: 'Certificate issuer distinguished name' })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Certificate scope (SERVICE, HOST, or GLOBAL)' })
          .exactOptional(),
        signed_by: z
          .string()
          .meta({ description: 'Certificate issuer (user or cephadm)' })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'Certificate status (valid, expiring, expired, invalid)' })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'Certificate target (service name or hostname)' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceCertificateRootCa = os
  .route({
    method: 'GET',
    path: '/api/service/certificate/root-ca',
    tags: ['Service'],
    summary: 'Get Root CA Certificate',
    description:
      '\n        Get the cephadm root CA certificate.\n\n        This endpoint returns the root Certificate Authority (CA) certificate\n        used by cephadm to sign other certificates in the cluster.\n\n        :return: Dictionary with certificate field containing root CA certificate in PEM format\n        ',
  })
  .output(
    z.object({
      certificate: z.string().meta({ description: 'Root CA certificate in PEM format' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceCertificateServiceName = os
  .route({
    method: 'GET',
    path: '/api/service/certificate/{service_name}',
    tags: ['Service'],
    description:
      "\n        Get detailed certificate information for a service.\n\n        :param service_name: The service name, e.g. 'rgw.myzone'.\n        :return: Detailed certificate information including full certificate details\n        ",
  })
  .input(z.object({ service_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceKnownTypes = os
  .route({
    method: 'GET',
    path: '/api/service/known_types',
    tags: ['Service'],
    description:
      "\n        Get a list of known service types, e.g. 'alertmanager',\n        'node-exporter', 'osd' or 'rgw'.\n        ",
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceServiceName = os
  .route({ method: 'GET', path: '/api/service/{service_name}', tags: ['Service'] })
  .input(z.object({ service_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiServiceServiceName = os
  .route({
    method: 'PUT',
    path: '/api/service/{service_name}',
    tags: ['Service'],
    description:
      "\n        :param service_spec: The service specification as JSON.\n        :param service_name: The service name, e.g. 'alertmanager'.\n        :return: None\n        ",
    successDescription: 'Resource updated.',
  })
  .input(z.object({ service_name: z.string(), service_spec: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiServiceServiceName = os
  .route({
    method: 'DELETE',
    path: '/api/service/{service_name}',
    tags: ['Service'],
    description:
      "\n        :param service_name: The service name, e.g. 'mds' or 'crash.foo'.\n        :return: None\n        ",
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ service_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceServiceNameDaemons = os
  .route({ method: 'GET', path: '/api/service/{service_name}/daemons', tags: ['Service'] })
  .input(z.object({ service_name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSettings = os
  .route({
    method: 'GET',
    path: '/api/settings',
    tags: ['Settings'],
    summary: 'Display Settings Information',
    description:
      '\n        Get the list of available options.\n        :param names: A comma separated list of option names that should\n        be processed. Defaults to ``None``.\n        :type names: None|str\n        :return: A list of available options.\n        :rtype: list[dict]\n        ',
  })
  .input(
    z.object({
      names: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        default: z.boolean().meta({ description: 'Default Settings' }).exactOptional(),
        name: z.string().meta({ description: 'Settings Name' }).exactOptional(),
        type: z.string().meta({ description: 'Type of Settings' }).exactOptional(),
        value: z.boolean().meta({ description: 'Settings Value' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSettings = os
  .route({
    method: 'PUT',
    path: '/api/settings',
    tags: ['Settings'],
    successDescription: 'Resource updated.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSettingsName = os
  .route({
    method: 'GET',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    description:
      '\n        Get the given option.\n        :param name: The name of the option.\n        :return: Returns a dict containing the name, type,\n        default value and current value of the given option.\n        :rtype: dict\n        ',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSettingsName = os
  .route({
    method: 'PUT',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    successDescription: 'Resource updated.',
  })
  .input(z.object({ name: z.string(), value: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSettingsName = os
  .route({
    method: 'DELETE',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbCluster = os
  .route({
    method: 'GET',
    path: '/api/smb/cluster',
    tags: ['SMB'],
    summary: 'List smb clusters',
    description: '\n        List smb clusters\n        ',
  })
  .output(
    z.array(
      z.object({
        auth_mode: z
          .string()
          .meta({ description: "Either 'active-directory' or 'user'" })
          .exactOptional(),
        cluster_id: z
          .string()
          .meta({ description: 'Unique identifier for the cluster' })
          .exactOptional(),
        custom_dns: z
          .array(z.string())
          .meta({ description: 'List of custom DNS server addresses' })
          .exactOptional(),
        domain_settings: z
          .object({
            join_sources: z
              .array(
                z.object({
                  ref: z
                    .string()
                    .meta({ description: 'Reference identifier for the join auth resource' }),
                  source_type: z.string().meta({ description: 'resource' }),
                }),
              )
              .meta({ description: 'List of join auth sources for domain settings' }),
            realm: z.string().meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
          })
          .meta({ description: 'Domain-specific settings for active-directory auth mode' })
          .exactOptional(),
        intent: z
          .string()
          .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" })
          .exactOptional(),
        placement: z
          .object({ count: z.int().meta({ description: 'Number of instances to place' }) })
          .meta({ description: 'Placement configuration for the resource' })
          .exactOptional(),
        public_addrs: z
          .array(
            z.object({
              address: z
                .string()
                .meta({
                  description: "This address will be assigned to one of the host's network devices",
                }),
              destination: z
                .string()
                .meta({ description: 'Defines where the system will assign the managed IPs.' }),
            }),
          )
          .meta({ description: 'Public Address' })
          .exactOptional(),
        resource_type: z.string().meta({ description: 'ceph.smb.cluster' }).exactOptional(),
        user_group_settings: z
          .array(
            z.object({
              ref: z
                .string()
                .meta({ description: 'Reference identifier for the user group resource' }),
              source_type: z.string().meta({ description: 'resource' }),
            }),
          )
          .meta({ description: 'User group settings for user auth mode' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSmbCluster = os
  .route({
    method: 'POST',
    path: '/api/smb/cluster',
    tags: ['SMB'],
    summary: 'Create smb cluster',
    description:
      '\n        Create an smb cluster\n\n        :param cluster_resource: Dict cluster data\n        :return: Returns cluster resource.\n        :rtype: Dict[str, Any]\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ cluster_resource: z.string().meta({ description: 'cluster_resource' }) }))
  .output(
    z.object({
      results: z
        .array(
          z.object({
            resource: z
              .object({
                auth_mode: z.string().meta({ description: "Either 'active-directory' or 'user'" }),
                cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                custom_dns: z
                  .array(z.string())
                  .meta({ description: 'List of custom DNS server addresses' }),
                domain_settings: z
                  .object({
                    join_sources: z
                      .array(
                        z.object({
                          ref: z
                            .string()
                            .meta({
                              description: 'Reference identifier for the join auth resource',
                            }),
                          source_type: z.string().meta({ description: 'resource' }),
                        }),
                      )
                      .meta({ description: 'List of join auth sources for domain settings' }),
                    realm: z
                      .string()
                      .meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
                  })
                  .meta({ description: 'Domain-specific settings for active-directory auth mode' }),
                intent: z
                  .string()
                  .meta({
                    description: "Desired state of the resource, e.g., 'present' or 'removed'",
                  }),
                placement: z
                  .object({ count: z.int().meta({ description: 'Number of instances to place' }) })
                  .meta({ description: 'Placement configuration for the resource' }),
                public_addrs: z
                  .array(
                    z.object({
                      address: z
                        .string()
                        .meta({
                          description:
                            "This address will be assigned to one of the host's network devices",
                        }),
                      destination: z
                        .string()
                        .meta({
                          description: 'Defines where the system will assign the managed IPs.',
                        }),
                    }),
                  )
                  .meta({ description: 'Public Address' }),
                resource_type: z.string().meta({ description: 'ceph.smb.cluster' }),
                user_group_settings: z
                  .array(
                    z.object({
                      ref: z
                        .string()
                        .meta({ description: 'Reference identifier for the user group resource' }),
                      source_type: z.string().meta({ description: 'resource' }),
                    }),
                  )
                  .meta({ description: 'User group settings for user auth mode' }),
              })
              .meta({ description: 'Resource' }),
            state: z
              .string()
              .meta({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
            success: z.boolean().meta({ description: 'Indicates if the operation was successful' }),
          }),
        )
        .meta({ description: 'List of operation results' }),
      success: z
        .boolean()
        .meta({ description: 'Indicates if the overall operation was successful' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbClusterClusterId = os
  .route({
    method: 'GET',
    path: '/api/smb/cluster/{cluster_id}',
    tags: ['SMB'],
    summary: 'Get an smb cluster',
    description: '\n        Get an smb cluster by cluster id\n        ',
  })
  .input(z.object({ cluster_id: z.string() }))
  .output(
    z.object({
      auth_mode: z.string().meta({ description: "Either 'active-directory' or 'user'" }),
      cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
      custom_dns: z.array(z.string()).meta({ description: 'List of custom DNS server addresses' }),
      domain_settings: z
        .object({
          join_sources: z
            .array(
              z.object({
                ref: z
                  .string()
                  .meta({ description: 'Reference identifier for the join auth resource' }),
                source_type: z.string().meta({ description: 'resource' }),
              }),
            )
            .meta({ description: 'List of join auth sources for domain settings' }),
          realm: z.string().meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
        })
        .meta({ description: 'Domain-specific settings for active-directory auth mode' }),
      intent: z
        .string()
        .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
      placement: z
        .object({ count: z.int().meta({ description: 'Number of instances to place' }) })
        .meta({ description: 'Placement configuration for the resource' }),
      public_addrs: z
        .array(
          z.object({
            address: z
              .string()
              .meta({
                description: "This address will be assigned to one of the host's network devices",
              }),
            destination: z
              .string()
              .meta({ description: 'Defines where the system will assign the managed IPs.' }),
          }),
        )
        .meta({ description: 'Public Address' }),
      resource_type: z.string().meta({ description: 'ceph.smb.cluster' }),
      user_group_settings: z
        .array(
          z.object({
            ref: z
              .string()
              .meta({ description: 'Reference identifier for the user group resource' }),
            source_type: z.string().meta({ description: 'resource' }),
          }),
        )
        .meta({ description: 'User group settings for user auth mode' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSmbClusterClusterId = os
  .route({
    method: 'DELETE',
    path: '/api/smb/cluster/{cluster_id}',
    tags: ['SMB'],
    summary: 'Remove an smb cluster',
    description:
      '\n        Remove an smb cluster\n\n        :param cluster_id: Cluster identifier\n        :return: None.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ cluster_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbJoinauth = os
  .route({
    method: 'GET',
    path: '/api/smb/joinauth',
    tags: ['SMB'],
    summary: 'List smb join authorization resources',
    description:
      '\n        List all smb join auth resources\n\n        :return: Returns list of join auth.\n        :rtype: List[Dict]\n        ',
  })
  .output(
    z.array(
      z.object({
        auth: z
          .object({
            password: z.string().meta({ description: 'Password for authentication' }),
            username: z.string().meta({ description: 'Username for authentication' }),
          })
          .meta({ description: 'Authentication credentials' })
          .exactOptional(),
        auth_id: z
          .string()
          .meta({ description: 'Unique identifier for the join auth resource' })
          .exactOptional(),
        intent: z
          .string()
          .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" })
          .exactOptional(),
        linked_to_cluster: z
          .string()
          .meta({
            description:
              'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
          })
          .exactOptional(),
        resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSmbJoinauth = os
  .route({
    method: 'POST',
    path: '/api/smb/joinauth',
    tags: ['SMB'],
    summary: 'Create smb join auth',
    description:
      '\n        Create smb join auth resource\n\n        :return: Returns join auth resource.\n        :rtype: Dict\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ join_auth: z.string() }))
  .output(
    z.object({
      results: z
        .array(
          z.object({
            resource: z
              .object({
                auth: z
                  .object({
                    password: z.string().meta({ description: 'Password for authentication' }),
                    username: z.string().meta({ description: 'Username for authentication' }),
                  })
                  .meta({ description: 'Authentication credentials' }),
                auth_id: z
                  .string()
                  .meta({ description: 'Unique identifier for the join auth resource' }),
                intent: z
                  .string()
                  .meta({
                    description: "Desired state of the resource, e.g., 'present' or 'removed'",
                  }),
                linked_to_cluster: z
                  .string()
                  .meta({
                    description:
                      'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                  }),
                resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
              })
              .meta({ description: 'Resource' }),
            state: z
              .string()
              .meta({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
            success: z.boolean().meta({ description: 'Indicates if the operation was successful' }),
          }),
        )
        .meta({ description: 'List of operation results' }),
      success: z
        .boolean()
        .meta({ description: 'Indicates if the overall operation was successful' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbJoinauthAuthId = os
  .route({
    method: 'GET',
    path: '/api/smb/joinauth/{auth_id}',
    tags: ['SMB'],
    summary: 'Get smb join authorization resource',
    description:
      '\n        Get Join auth resource\n\n        :return: Returns join auth.\n        :rtype: Dict\n        ',
  })
  .input(z.object({ auth_id: z.string() }))
  .output(
    z.object({
      auth: z
        .object({
          password: z.string().meta({ description: 'Password for authentication' }),
          username: z.string().meta({ description: 'Username for authentication' }),
        })
        .meta({ description: 'Authentication credentials' }),
      auth_id: z.string().meta({ description: 'Unique identifier for the join auth resource' }),
      intent: z
        .string()
        .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
      linked_to_cluster: z
        .string()
        .meta({
          description:
            'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        }),
      resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSmbJoinauthAuthId = os
  .route({
    method: 'DELETE',
    path: '/api/smb/joinauth/{auth_id}',
    tags: ['SMB'],
    summary: 'Delete smb join auth',
    description:
      '\n        Delete smb join auth resource\n\n        :param auth_id: Join Auth identifier\n        :return: None.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ auth_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbShare = os
  .route({
    method: 'GET',
    path: '/api/smb/share',
    tags: ['SMB'],
    summary: 'List smb shares',
    description:
      '\n        List all smb shares or all shares for a given cluster\n\n        :param cluster_id: Dict containing cluster information\n        :return: Returns list of shares.\n        :rtype: List[Dict]\n        ',
  })
  .input(z.object({ cluster_id: z.string().exactOptional() }))
  .output(
    z.object({
      browseable: z.boolean().meta({ description: 'Indicates if the share is browseable' }),
      cephfs: z
        .object({
          path: z.string().meta({ description: 'Path within the CephFS file system' }),
          provider: z
            .string()
            .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
          subvolume: z.string().meta({ description: 'Subvolume within the CephFS file system' }),
          subvolumegroup: z.string().meta({ description: 'Subvolume Group in CephFS file system' }),
          volume: z.string().meta({ description: 'Name of the CephFS file system' }),
        })
        .meta({ description: 'Configuration for the CephFS share' }),
      cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
      intent: z
        .string()
        .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
      name: z.string().meta({ description: 'Name of the share' }),
      read_bw_limit: z.int().meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
      read_delay_max: z.int().meta({ description: 'QoS: max read delay in seconds (0-300)' }),
      read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
      readonly: z.boolean().meta({ description: 'Indicates if the share is read-only' }),
      resource_type: z.string().meta({ description: 'ceph.smb.share' }),
      share_id: z.string().meta({ description: 'Unique identifier for the share' }),
      write_bw_limit: z.int().meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
      write_delay_max: z.int().meta({ description: 'QoS: max write delay in seconds (0-300)' }),
      write_iops_limit: z.int().meta({ description: 'QoS: max write IOPS (0=disabled)' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSmbShare = os
  .route({
    method: 'POST',
    path: '/api/smb/share',
    tags: ['SMB'],
    summary: 'Create smb share',
    description:
      '\n        Create an smb share\n\n        :param share_resource: Dict share data\n        :return: Returns share resource.\n        :rtype: Dict[str, Any]\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ share_resource: z.string().meta({ description: 'share_resource' }) }))
  .output(
    z.object({
      results: z
        .array(
          z.object({
            resource: z
              .object({
                browseable: z
                  .boolean()
                  .meta({ description: 'Indicates if the share is browseable' }),
                cephfs: z
                  .object({
                    path: z.string().meta({ description: 'Path within the CephFS file system' }),
                    provider: z
                      .string()
                      .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
                    subvolume: z
                      .string()
                      .meta({ description: 'Subvolume within the CephFS file system' }),
                    subvolumegroup: z
                      .string()
                      .meta({ description: 'Subvolume Group in CephFS file system' }),
                    volume: z.string().meta({ description: 'Name of the CephFS file system' }),
                  })
                  .meta({ description: 'Configuration for the CephFS share' }),
                cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                intent: z
                  .string()
                  .meta({
                    description: "Desired state of the resource, e.g., 'present' or 'removed'",
                  }),
                name: z.string().meta({ description: 'Name of the share' }),
                read_bw_limit: z
                  .int()
                  .meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
                read_delay_max: z
                  .int()
                  .meta({ description: 'QoS: max read delay in seconds (0-300)' }),
                read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
                readonly: z.boolean().meta({ description: 'Indicates if the share is read-only' }),
                resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                share_id: z.string().meta({ description: 'Unique identifier for the share' }),
                write_bw_limit: z
                  .int()
                  .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                write_delay_max: z
                  .int()
                  .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                write_iops_limit: z.int().meta({ description: 'QoS: max write IOPS (0=disabled)' }),
              })
              .meta({ description: 'Resource' }),
            state: z
              .string()
              .meta({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
            success: z.boolean().meta({ description: 'Indicates if the operation was successful' }),
          }),
        )
        .meta({ description: 'List of operation results' }),
      success: z
        .boolean()
        .meta({ description: 'Indicates if the overall operation was successful' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSmbShareQos = os
  .route({
    method: 'PUT',
    path: '/api/smb/share/qos',
    tags: ['SMB'],
    summary: 'Update SMB share QoS rate limiting',
    description:
      '\n        Update QoS rate limit parameters for an SMB share.\n        Omitted parameters are left unchanged. Use 0 to disable a limit.\n        ',
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
      read_bw_limit: z
        .int()
        .meta({ description: 'Max read bandwidth B/s (0=disabled)' })
        .exactOptional(),
      read_delay_max: z
        .int()
        .meta({ description: 'Max read delay in seconds (0-300)' })
        .exactOptional(),
      read_iops_limit: z
        .int()
        .meta({ description: 'Max read IOPS (0=disabled, 0-1000000)' })
        .exactOptional(),
      share_id: z.string().meta({ description: 'Unique identifier for the share' }),
      write_bw_limit: z
        .int()
        .meta({ description: 'Max write bandwidth B/s (0=disabled)' })
        .exactOptional(),
      write_delay_max: z
        .int()
        .meta({ description: 'Max write delay in seconds (0-300)' })
        .exactOptional(),
      write_iops_limit: z
        .int()
        .meta({ description: 'Max write IOPS (0=disabled, 0-1000000)' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbShareClusterIdShareId = os
  .route({
    method: 'GET',
    path: '/api/smb/share/{cluster_id}/{share_id}',
    tags: ['SMB'],
    summary: 'Get an smb share',
    description: '\n        Get an smb share by cluster and share id\n        ',
  })
  .input(z.object({ cluster_id: z.string(), share_id: z.string() }))
  .output(
    z.object({
      browseable: z.boolean().meta({ description: 'Indicates if the share is browseable' }),
      cephfs: z
        .object({
          path: z.string().meta({ description: 'Path within the CephFS file system' }),
          provider: z
            .string()
            .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
          subvolume: z.string().meta({ description: 'Subvolume within the CephFS file system' }),
          subvolumegroup: z.string().meta({ description: 'Subvolume Group in CephFS file system' }),
          volume: z.string().meta({ description: 'Name of the CephFS file system' }),
        })
        .meta({ description: 'Configuration for the CephFS share' }),
      cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
      intent: z
        .string()
        .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
      name: z.string().meta({ description: 'Name of the share' }),
      read_bw_limit: z.int().meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
      read_delay_max: z.int().meta({ description: 'QoS: max read delay in seconds (0-300)' }),
      read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
      readonly: z.boolean().meta({ description: 'Indicates if the share is read-only' }),
      resource_type: z.string().meta({ description: 'ceph.smb.share' }),
      share_id: z.string().meta({ description: 'Unique identifier for the share' }),
      write_bw_limit: z.int().meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
      write_delay_max: z.int().meta({ description: 'QoS: max write delay in seconds (0-300)' }),
      write_iops_limit: z.int().meta({ description: 'QoS: max write IOPS (0=disabled)' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSmbShareClusterIdShareId = os
  .route({
    method: 'DELETE',
    path: '/api/smb/share/{cluster_id}/{share_id}',
    tags: ['SMB'],
    summary: 'Remove an smb share',
    description:
      '\n        Remove an smb share from a given cluster\n\n        :param cluster_id: Cluster identifier\n        :param share_id: Share identifier\n        :return: None.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ cluster_id: z.string(), share_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbUsersgroups = os
  .route({
    method: 'GET',
    path: '/api/smb/usersgroups',
    tags: ['SMB'],
    summary: 'List smb user resources',
    description:
      '\n        List all smb usersgroups resources\n\n        :return: Returns list of usersgroups\n        :rtype: List[Dict]\n        ',
  })
  .output(
    z.array(
      z.object({
        intent: z
          .string()
          .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" })
          .exactOptional(),
        linked_to_cluster: z
          .string()
          .meta({
            description:
              'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
          })
          .exactOptional(),
        resource_type: z.string().meta({ description: 'ceph.smb.usersgroups' }).exactOptional(),
        users_groups_id: z
          .string()
          .meta({ description: 'A short string identifying the usersgroups resource' })
          .exactOptional(),
        values: z
          .object({
            groups: z
              .array(z.object({ name: z.string().meta({ description: 'The name of the group' }) }))
              .meta({ description: 'List of group objects, each containing a name' }),
            users: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'The user name' }),
                  password: z.string().meta({ description: 'The password for the user' }),
                }),
              )
              .meta({ description: 'List of user objects, each containing a name and password' }),
          })
          .meta({ description: 'Required object containing users and groups information' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSmbUsersgroups = os
  .route({
    method: 'POST',
    path: '/api/smb/usersgroups',
    tags: ['SMB'],
    summary: 'Create smb usersgroups',
    description:
      '\n        Create smb usersgroups resource\n\n        :return: Returns usersgroups resource.\n        :rtype: Dict\n        ',
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ usersgroups: z.string() }))
  .output(
    z.object({
      results: z
        .array(
          z.object({
            resource: z
              .object({
                results: z
                  .array(
                    z.object({
                      resource: z
                        .object({
                          auth: z
                            .object({
                              password: z
                                .string()
                                .meta({ description: 'Password for authentication' }),
                              username: z
                                .string()
                                .meta({ description: 'Username for authentication' }),
                            })
                            .meta({ description: 'Authentication credentials' }),
                          auth_id: z
                            .string()
                            .meta({ description: 'Unique identifier for the join auth resource' }),
                          intent: z
                            .string()
                            .meta({
                              description:
                                "Desired state of the resource, e.g., 'present' or 'removed'",
                            }),
                          linked_to_cluster: z
                            .string()
                            .meta({
                              description:
                                'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                            }),
                          resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
                        })
                        .meta({ description: 'Resource' }),
                      state: z
                        .string()
                        .meta({
                          description:
                            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                        }),
                      success: z
                        .boolean()
                        .meta({ description: 'Indicates if the operation was successful' }),
                    }),
                  )
                  .meta({ description: 'List of operation results' }),
                success: z
                  .boolean()
                  .meta({ description: 'Indicates if the overall operation was successful' }),
              })
              .meta({ description: 'Resource' }),
            state: z
              .string()
              .meta({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
            success: z.boolean().meta({ description: 'Indicates if the operation was successful' }),
          }),
        )
        .meta({ description: 'List of operation results' }),
      success: z
        .boolean()
        .meta({ description: 'Indicates if the overall operation was successful' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbUsersgroupsUsersGroupsId = os
  .route({
    method: 'GET',
    path: '/api/smb/usersgroups/{users_groups_id}',
    tags: ['SMB'],
    summary: 'Get smb usersgroups authorization resource',
    description:
      '\n        Get Users and groups resource\n\n        :return: Returns join auth.\n        :rtype: Dict\n        ',
  })
  .input(z.object({ users_groups_id: z.string() }))
  .output(
    z.object({
      intent: z
        .string()
        .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
      linked_to_cluster: z
        .string()
        .meta({
          description:
            'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        }),
      resource_type: z.string().meta({ description: 'ceph.smb.usersgroups' }),
      users_groups_id: z
        .string()
        .meta({ description: 'A short string identifying the usersgroups resource' }),
      values: z
        .object({
          groups: z
            .array(z.object({ name: z.string().meta({ description: 'The name of the group' }) }))
            .meta({ description: 'List of group objects, each containing a name' }),
          users: z
            .array(
              z.object({
                name: z.string().meta({ description: 'The user name' }),
                password: z.string().meta({ description: 'The password for the user' }),
              }),
            )
            .meta({ description: 'List of user objects, each containing a name and password' }),
        })
        .meta({ description: 'Required object containing users and groups information' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSmbUsersgroupsUsersGroupsId = os
  .route({
    method: 'DELETE',
    path: '/api/smb/usersgroups/{users_groups_id}',
    tags: ['SMB'],
    summary: 'Delete smb join auth',
    description:
      '\n        Delete smb usersgroups resource\n\n        :param users_group_id: Users  identifier\n        :return: None.\n        ',
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ users_groups_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSummary = os
  .route({ method: 'GET', path: '/api/summary', tags: ['Summary'], summary: 'Display Summary' })
  .output(
    z.object({
      executing_tasks: z.array(z.string()).meta({ description: '' }),
      finished_tasks: z
        .array(
          z.object({
            begin_time: z.string().meta({ description: '' }),
            duration: z.int().meta({ description: '' }),
            end_time: z.string().meta({ description: '' }),
            exception: z.string().meta({ description: '' }),
            metadata: z
              .object({ pool: z.int().meta({ description: '' }) })
              .meta({ description: '' }),
            name: z.string().meta({ description: '' }),
            progress: z.int().meta({ description: '' }),
            ret_value: z.string().meta({ description: '' }),
            success: z.boolean().meta({ description: '' }),
          }),
        )
        .meta({ description: '' }),
      have_mon_connection: z.string().meta({ description: '' }),
      health_status: z.string().meta({ description: '' }),
      mgr_host: z.string().meta({ description: '' }),
      mgr_id: z.string().meta({ description: '' }),
      rbd_mirroring: z
        .object({
          errors: z.int().meta({ description: '' }),
          warnings: z.int().meta({ description: '' }),
        })
        .meta({ description: '' }),
      version: z.string().meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTask = os
  .route({ method: 'GET', path: '/api/task', tags: ['Task'], summary: 'Display Tasks' })
  .input(
    z.object({
      name: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.object({
      executing_tasks: z.string().meta({ description: 'ongoing executing tasks' }),
      finished_tasks: z
        .array(
          z.object({
            begin_time: z.string().meta({ description: 'Task begin time' }),
            duration: z.int().meta({ description: '' }),
            end_time: z.string().meta({ description: 'Task end time' }),
            exception: z.boolean().meta({ description: '' }),
            metadata: z
              .object({ pool: z.int().meta({ description: '' }) })
              .meta({ description: '' }),
            name: z.string().meta({ description: 'finished tasks name' }),
            progress: z.int().meta({ description: 'Progress of tasks' }),
            ret_value: z.boolean().meta({ description: '' }),
            success: z.boolean().meta({ description: '' }),
          }),
        )
        .meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTelemetry = os
  .route({
    method: 'PUT',
    path: '/api/telemetry',
    tags: ['Telemetry'],
    description:
      "\n        Enables or disables sending data collected by the Telemetry\n        module.\n        :param enable: Enable or disable sending data\n        :type enable: bool\n        :param license_name: License string e.g. 'sharing-1-0' to\n        make sure the user is aware of and accepts the license\n        for sharing Telemetry data.\n        :type license_name: string\n        ",
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      enable: z.boolean().default(true).exactOptional(),
      license_name: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryReport = os
  .route({
    method: 'GET',
    path: '/api/telemetry/report',
    tags: ['Telemetry'],
    summary: 'Get Detailed Telemetry report',
    description:
      '\n        Get Ceph and device report data\n        :return: Ceph and device report data\n        :rtype: dict\n        ',
  })
  .output(
    z.object({
      device_report: z.string().meta({ description: '' }),
      report: z
        .object({
          balancer: z
            .object({
              active: z.boolean().meta({ description: '' }),
              mode: z.string().meta({ description: '' }),
            })
            .meta({ description: '' }),
          channels: z.array(z.string()).meta({ description: '' }),
          channels_available: z.array(z.string()).meta({ description: '' }),
          config: z
            .object({
              active_changed: z.array(z.string()).meta({ description: '' }),
              cluster_changed: z.array(z.string()).meta({ description: '' }),
            })
            .meta({ description: '' }),
          crashes: z.array(z.int()).meta({ description: '' }),
          created: z.string().meta({ description: '' }),
          crush: z
            .object({
              bucket_algs: z
                .object({ straw2: z.int().meta({ description: '' }) })
                .meta({ description: '' }),
              bucket_sizes: z
                .object({
                  '1': z.int().meta({ description: '' }),
                  '3': z.int().meta({ description: '' }),
                })
                .meta({ description: '' }),
              bucket_types: z
                .object({
                  '1': z.int().meta({ description: '' }),
                  '11': z.int().meta({ description: '' }),
                })
                .meta({ description: '' }),
              compat_weight_set: z.boolean().meta({ description: '' }),
              device_classes: z.array(z.int()).meta({ description: '' }),
              num_buckets: z.int().meta({ description: '' }),
              num_devices: z.int().meta({ description: '' }),
              num_rules: z.int().meta({ description: '' }),
              num_types: z.int().meta({ description: '' }),
              num_weight_sets: z.int().meta({ description: '' }),
              tunables: z
                .object({
                  allowed_bucket_algs: z.int().meta({ description: '' }),
                  choose_local_fallback_tries: z.int().meta({ description: '' }),
                  choose_local_tries: z.int().meta({ description: '' }),
                  choose_total_tries: z.int().meta({ description: '' }),
                  chooseleaf_descend_once: z.int().meta({ description: '' }),
                  chooseleaf_stable: z.int().meta({ description: '' }),
                  chooseleaf_vary_r: z.int().meta({ description: '' }),
                  has_v2_rules: z.int().meta({ description: '' }),
                  has_v3_rules: z.int().meta({ description: '' }),
                  has_v4_buckets: z.int().meta({ description: '' }),
                  has_v5_rules: z.int().meta({ description: '' }),
                  legacy_tunables: z.int().meta({ description: '' }),
                  minimum_required_version: z.string().meta({ description: '' }),
                  optimal_tunables: z.int().meta({ description: '' }),
                  profile: z.string().meta({ description: '' }),
                  require_feature_tunables: z.int().meta({ description: '' }),
                  require_feature_tunables2: z.int().meta({ description: '' }),
                  require_feature_tunables3: z.int().meta({ description: '' }),
                  require_feature_tunables5: z.int().meta({ description: '' }),
                  straw_calc_version: z.int().meta({ description: '' }),
                })
                .meta({ description: '' }),
            })
            .meta({ description: '' }),
          fs: z
            .object({
              count: z.int().meta({ description: '' }),
              feature_flags: z
                .object({
                  enable_multiple: z.boolean().meta({ description: '' }),
                  ever_enabled_multiple: z.boolean().meta({ description: '' }),
                })
                .meta({ description: '' }),
              filesystems: z.array(z.int()).meta({ description: '' }),
              num_standby_mds: z.int().meta({ description: '' }),
              total_num_mds: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
          hosts: z
            .object({
              num: z.int().meta({ description: '' }),
              num_with_mds: z.int().meta({ description: '' }),
              num_with_mgr: z.int().meta({ description: '' }),
              num_with_mon: z.int().meta({ description: '' }),
              num_with_osd: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
          leaderboard: z.boolean().meta({ description: '' }),
          license: z.string().meta({ description: '' }),
          metadata: z
            .object({
              mon: z
                .object({
                  arch: z
                    .object({ x86_64: z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  ceph_version: z
                    .object({
                      'ceph version 16.0.0-3151-gf202994fcf': z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  cpu: z
                    .object({
                      'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  distro: z
                    .object({ centos: z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  distro_description: z
                    .object({ 'CentOS Linux 8 (Core)': z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  kernel_description: z
                    .object({
                      '#1 SMP Wed Jul 1 19:53:01 UTC 2020': z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  kernel_version: z
                    .object({ '5.7.7-200.fc32.x86_64': z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  os: z
                    .object({ Linux: z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                })
                .meta({ description: '' }),
              osd: z
                .object({
                  arch: z
                    .object({ x86_64: z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  ceph_version: z
                    .object({
                      'ceph version 16.0.0-3151-gf202994fcf': z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  cpu: z
                    .object({
                      'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  distro: z
                    .object({ centos: z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  distro_description: z
                    .object({ 'CentOS Linux 8 (Core)': z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  kernel_description: z
                    .object({
                      '#1 SMP Wed Jul 1 19:53:01 UTC 2020': z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  kernel_version: z
                    .object({ '5.7.7-200.fc32.x86_64': z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  os: z
                    .object({ Linux: z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  osd_objectstore: z
                    .object({ bluestore: z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                  rotational: z
                    .object({ '1': z.int().meta({ description: '' }) })
                    .meta({ description: '' }),
                })
                .meta({ description: '' }),
            })
            .meta({ description: '' }),
          mon: z
            .object({
              count: z.int().meta({ description: '' }),
              features: z
                .object({
                  optional: z.array(z.int()).meta({ description: '' }),
                  persistent: z.array(z.string()).meta({ description: '' }),
                })
                .meta({ description: '' }),
              ipv4_addr_mons: z.int().meta({ description: '' }),
              ipv6_addr_mons: z.int().meta({ description: '' }),
              min_mon_release: z.int().meta({ description: '' }),
              v1_addr_mons: z.int().meta({ description: '' }),
              v2_addr_mons: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
          osd: z
            .object({
              cluster_network: z.boolean().meta({ description: '' }),
              count: z.int().meta({ description: '' }),
              require_min_compat_client: z.string().meta({ description: '' }),
              require_osd_release: z.string().meta({ description: '' }),
            })
            .meta({ description: '' }),
          pools: z
            .array(
              z.object({
                cache_mode: z.string().meta({ description: '' }),
                erasure_code_profile: z.string().meta({ description: '' }),
                min_size: z.int().meta({ description: '' }),
                pg_autoscale_mode: z.string().meta({ description: '' }),
                pg_num: z.int().meta({ description: '' }),
                pgp_num: z.int().meta({ description: '' }),
                pool: z.int().meta({ description: '' }),
                size: z.int().meta({ description: '' }),
                target_max_bytes: z.int().meta({ description: '' }),
                target_max_objects: z.int().meta({ description: '' }),
                type: z.string().meta({ description: '' }),
              }),
            )
            .meta({ description: '' }),
          rbd: z
            .object({
              mirroring_by_pool: z.array(z.boolean()).meta({ description: '' }),
              num_images_by_pool: z.array(z.int()).meta({ description: '' }),
              num_pools: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
          report_id: z.string().meta({ description: '' }),
          report_timestamp: z.string().meta({ description: '' }),
          report_version: z.int().meta({ description: '' }),
          rgw: z
            .object({
              count: z.int().meta({ description: '' }),
              frontends: z.array(z.string()).meta({ description: '' }),
              zonegroups: z.int().meta({ description: '' }),
              zones: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
          services: z.object({ rgw: z.int().meta({ description: '' }) }).meta({ description: '' }),
          usage: z
            .object({
              pg_num: z.int().meta({ description: '' }),
              pools: z.int().meta({ description: '' }),
              total_avail_bytes: z.int().meta({ description: '' }),
              total_bytes: z.int().meta({ description: '' }),
              total_used_bytes: z.int().meta({ description: '' }),
            })
            .meta({ description: '' }),
        })
        .meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUser = os
  .route({ method: 'GET', path: '/api/user', tags: ['User'], summary: 'Get List Of Users' })
  .output(
    z.object({
      email: z.string().meta({ description: 'User email address' }),
      enabled: z.boolean().meta({ description: 'Is the user enabled?' }),
      lastUpdate: z.int().meta({ description: 'Details last updated' }),
      name: z.string().meta({ description: 'User Name' }),
      pwdExpirationDate: z.string().meta({ description: 'Password Expiration date' }),
      pwdUpdateRequired: z.boolean().meta({ description: 'Is Password Update Required?' }),
      roles: z.array(z.string()).meta({ description: 'User Roles' }),
      username: z.string().meta({ description: 'Username of the user' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUser = os
  .route({
    method: 'POST',
    path: '/api/user',
    tags: ['User'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      email: z.string().exactOptional(),
      enabled: z.boolean().default(true).exactOptional(),
      name: z.string().exactOptional(),
      password: z.string().exactOptional(),
      pwdExpirationDate: z.string().exactOptional(),
      pwdUpdateRequired: z.boolean().default(true).exactOptional(),
      roles: z.string().exactOptional(),
      username: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserValidatePassword = os
  .route({
    method: 'POST',
    path: '/api/user/validate_password',
    tags: ['UserPasswordPolicy'],
    description:
      "\n        Check if the password meets the password policy.\n        :param password: The password to validate.\n        :param username: The name of the user (optional).\n        :param old_password: The old password (optional).\n        :return: An object with properties valid, credits and valuation.\n        'credits' contains the password complexity credits and\n        'valuation' the textual summary of the validation.\n        ",
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    z.object({
      old_password: z.string().exactOptional(),
      password: z.string(),
      username: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserUsername = os
  .route({ method: 'GET', path: '/api/user/{username}', tags: ['User'] })
  .input(z.object({ username: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserUsername = os
  .route({
    method: 'PUT',
    path: '/api/user/{username}',
    tags: ['User'],
    successDescription: 'Resource updated.',
  })
  .input(
    z.object({
      username: z.string(),
      email: z.string().exactOptional(),
      enabled: z.string().exactOptional(),
      name: z.string().exactOptional(),
      password: z.string().exactOptional(),
      pwdExpirationDate: z.string().exactOptional(),
      pwdUpdateRequired: z.boolean().default(false).exactOptional(),
      roles: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserUsername = os
  .route({
    method: 'DELETE',
    path: '/api/user/{username}',
    tags: ['User'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(z.object({ username: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserUsernameChangePassword = os
  .route({
    method: 'POST',
    path: '/api/user/{username}/change_password',
    tags: ['UserChangePassword'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(z.object({ username: z.string(), new_password: z.string(), old_password: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
