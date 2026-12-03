import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      password: v.pipe(v.string(), v.description('Password')),
      ttl: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Token Time to Live (in hours)')),
      ),
      username: v.pipe(v.string(), v.description('Username')),
    }),
  )
  .output(
    v.object({
      permissions: v.pipe(
        v.object({ cephfs: v.pipe(v.array(v.string()), v.description('')) }),
        v.description('List of permissions acquired'),
      ),
      pwdExpirationDate: v.pipe(v.string(), v.description('Password expiration date')),
      pwdUpdateRequired: v.pipe(v.boolean(), v.description('Is password update required?')),
      sso: v.pipe(v.boolean(), v.description('Uses single sign on?')),
      token: v.pipe(v.string(), v.description('Authentication Token')),
      username: v.pipe(v.string(), v.description('Username')),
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
  .input(v.object({ token: v.string() }))
  .output(
    v.object({
      permissions: v.pipe(
        v.object({ cephfs: v.pipe(v.array(v.string()), v.description('')) }),
        v.description('List of permissions acquired'),
      ),
      pwdUpdateRequired: v.pipe(v.boolean(), v.description('Is password update required?')),
      sso: v.pipe(v.boolean(), v.description('Uses single sign on?')),
      username: v.pipe(v.string(), v.description('Username')),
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImage = os
  .route({ method: 'GET', path: '/api/block/image', tags: ['Rbd'], summary: 'Display Rbd Images' })
  .input(
    v.object({
      pool_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          pool_name: v.pipe(v.string(), v.description('pool name')),
          value: v.pipe(v.array(v.string()), v.description('')),
        }),
      ),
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
    v.object({
      configuration: v.optional(v.string()),
      data_pool: v.optional(v.string()),
      features: v.optional(v.string()),
      metadata: v.optional(v.string()),
      mirror_mode: v.optional(v.string()),
      name: v.string(),
      namespace: v.optional(v.string()),
      obj_size: v.optional(v.pipe(v.number(), v.integer())),
      pool_name: v.string(),
      schedule_interval: v.optional(v.string(), ''),
      size: v.pipe(v.number(), v.integer()),
      stripe_count: v.optional(v.pipe(v.number(), v.integer())),
      stripe_unit: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageCloneFormatVersion = os
  .route({
    method: 'GET',
    path: '/api/block/image/clone_format_version',
    tags: ['Rbd'],
    description: 'Return the RBD clone format version.\n        ',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageDefaultFeatures = os
  .route({ method: 'GET', path: '/api/block/image/default_features', tags: ['Rbd'] })
  .output(v.object({}))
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
    v.object({
      pool_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          pool_name: v.pipe(v.string(), v.description('pool name')),
          status: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          value: v.pipe(v.array(v.string()), v.description('')),
        }),
      ),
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
    v.object({
      pool_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(
    v.object({
      image_id_spec: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ image_id_spec: v.string(), new_image_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageImageSpec = os
  .route({
    method: 'GET',
    path: '/api/block/image/{image_spec}',
    tags: ['Rbd'],
    summary: 'Get Rbd Image Info',
  })
  .input(
    v.object({
      image_spec: v.string(),
      omit_usage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          pool_name: v.pipe(v.string(), v.description('pool name')),
          value: v.pipe(v.array(v.string()), v.description('')),
        }),
      ),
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
    v.object({
      image_spec: v.string(),
      configuration: v.optional(v.string()),
      enable_mirror: v.optional(v.string()),
      features: v.optional(v.string()),
      force: v.optional(v.optional(v.boolean(), false)),
      image_mirror_mode: v.optional(v.string()),
      metadata: v.optional(v.string()),
      mirror_mode: v.optional(v.string()),
      name: v.optional(v.string()),
      primary: v.optional(v.string()),
      remove_scheduling: v.optional(v.optional(v.boolean(), false)),
      resync: v.optional(v.optional(v.boolean(), false)),
      schedule_interval: v.optional(v.optional(v.string(), '')),
      schedule_level: v.optional(v.string()),
      size: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockImageImageSpec = os
  .route({
    method: 'DELETE',
    path: '/api/block/image/{image_spec}',
    tags: ['Rbd'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ image_spec: v.string() }))
  .output(v.object({}))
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
    v.object({
      image_spec: v.string(),
      configuration: v.optional(v.string()),
      data_pool: v.optional(v.string()),
      dest_image_name: v.string(),
      dest_namespace: v.string(),
      dest_pool_name: v.string(),
      features: v.optional(v.string()),
      metadata: v.optional(v.string()),
      obj_size: v.optional(v.pipe(v.number(), v.integer())),
      snapshot_name: v.optional(v.string()),
      stripe_count: v.optional(v.pipe(v.number(), v.integer())),
      stripe_unit: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecFlatten = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/flatten',
    tags: ['Rbd'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ image_spec: v.string() }))
  .output(v.object({}))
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
  .input(
    v.object({
      image_spec: v.string(),
      delay: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
    }),
  )
  .output(v.object({}))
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
    v.object({
      image_spec: v.string(),
      mirrorImageSnapshot: v.string(),
      snapshot_name: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockImageImageSpecSnapSnapshotName = os
  .route({
    method: 'PUT',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}',
    tags: ['RbdSnapshot'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      image_spec: v.string(),
      snapshot_name: v.string(),
      is_protected: v.optional(v.boolean()),
      new_snap_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockImageImageSpecSnapSnapshotName = os
  .route({
    method: 'DELETE',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}',
    tags: ['RbdSnapshot'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ image_spec: v.string(), snapshot_name: v.string() }))
  .output(v.object({}))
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
    v.object({
      image_spec: v.string(),
      snapshot_name: v.string(),
      child_image_name: v.string(),
      child_namespace: v.optional(v.string()),
      child_pool_name: v.string(),
      clone_by_snap_id: v.optional(v.optional(v.boolean(), false)),
      configuration: v.optional(v.string()),
      data_pool: v.optional(v.string()),
      features: v.optional(v.string()),
      metadata: v.optional(v.string()),
      obj_size: v.optional(v.pipe(v.number(), v.integer())),
      stripe_count: v.optional(v.pipe(v.number(), v.integer())),
      stripe_unit: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecSnapSnapshotNameRollback = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}/rollback',
    tags: ['RbdSnapshot'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ image_spec: v.string(), snapshot_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolName = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}',
    tags: ['RbdMirroringPoolMode'],
    summary: 'Display Rbd Mirroring Summary',
  })
  .input(v.object({ pool_name: v.string() }))
  .output(v.object({ mirror_mode: v.pipe(v.string(), v.description('Mirror Mode')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringPoolPoolName = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/pool/{pool_name}',
    tags: ['RbdMirroringPoolMode'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ pool_name: v.string(), mirror_mode: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockMirroringPoolPoolNameBootstrapPeer = os
  .route({
    method: 'POST',
    path: '/api/block/mirroring/pool/{pool_name}/bootstrap/peer',
    tags: ['RbdMirroringPoolBootstrap'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ pool_name: v.string(), direction: v.string(), token: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockMirroringPoolPoolNameBootstrapToken = os
  .route({
    method: 'POST',
    path: '/api/block/mirroring/pool/{pool_name}/bootstrap/token',
    tags: ['RbdMirroringPoolBootstrap'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ pool_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolNamePeer = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}/peer',
    tags: ['RbdMirroringPoolPeer'],
  })
  .input(v.object({ pool_name: v.string() }))
  .output(v.object({}))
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
    v.object({
      pool_name: v.string(),
      client_id: v.string(),
      cluster_name: v.string(),
      key: v.optional(v.string()),
      mon_host: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
  })
  .input(v.object({ pool_name: v.string(), peer_uuid: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      pool_name: v.string(),
      peer_uuid: v.string(),
      client_id: v.optional(v.string()),
      cluster_name: v.optional(v.string()),
      key: v.optional(v.string()),
      mon_host: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'DELETE',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ pool_name: v.string(), peer_uuid: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringSiteName = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/site_name',
    tags: ['RbdMirroring'],
    summary: 'Display Rbd Mirroring sitename',
  })
  .output(v.object({ site_name: v.pipe(v.string(), v.description('Site Name')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringSiteName = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/site_name',
    tags: ['RbdMirroring'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ site_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringSummary = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/summary',
    tags: ['RbdMirroringSummary'],
    summary: 'Display Rbd Mirroring Summary',
  })
  .output(
    v.object({
      content_data: v.pipe(
        v.object({
          daemons: v.pipe(v.array(v.string()), v.description('')),
          image_error: v.pipe(v.array(v.string()), v.description('')),
          image_ready: v.pipe(v.array(v.string()), v.description('')),
          image_syncing: v.pipe(v.array(v.string()), v.description('')),
          pools: v.pipe(
            v.array(
              v.object({
                health: v.pipe(v.string(), v.description('pool health')),
                health_color: v.pipe(v.string(), v.description('')),
                mirror_mode: v.pipe(v.string(), v.description('status')),
                name: v.pipe(v.string(), v.description('Pool name')),
                peer_uuids: v.pipe(v.array(v.string()), v.description('')),
              }),
            ),
            v.description('Pools'),
          ),
        }),
        v.description(''),
      ),
      site_name: v.pipe(v.string(), v.description('site name')),
      status: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolNameImageNameSummary = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/{pool_name}/{image_name}/summary',
    tags: ['RbdMirroringSummary'],
  })
  .input(v.object({ pool_name: v.string(), image_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroup = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group',
    tags: ['RbdGroup'],
    summary: 'List all RBD groups in a pool',
  })
  .input(
    v.object({
      pool_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          group: v.pipe(v.string(), v.description('group name')),
          num_images: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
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
    v.object({
      pool_name: v.string(),
      name: v.pipe(v.string(), v.description('Name for the new group')),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupName = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}',
    tags: ['RbdGroup'],
    summary: 'Get details of a specific RBD group including its member images',
  })
  .input(
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      images: v.pipe(
        v.array(v.object({})),
        v.description('List of images in the group with their pool, namespace, and name'),
      ),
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
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          ),
        ),
      ),
      new_name: v.pipe(v.string(), v.description('New name for the group')),
    }),
  )
  .output(v.partial(v.object({})))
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
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      image_name: v.pipe(v.string(), v.description('Name of the image to add to the group')),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      image_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupNameSnap = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap',
    tags: ['RbdGroupSnapshot'],
    summary: 'List all snapshots of an RBD group',
  })
  .input(
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('snapshot id')),
          name: v.pipe(v.string(), v.description('snapshot name')),
          namespace_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('namespace type')),
          state: v.pipe(v.pipe(v.number(), v.integer()), v.description('snapshot state')),
        }),
      ),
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
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      flags: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('Snapshot creation flags (optional)'),
        ),
      ),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          ),
        ),
      ),
      snapshot_name: v.pipe(v.string(), v.description('Name for the new snapshot')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}',
    tags: ['RbdGroupSnapshot'],
    summary: 'Get detailed information about a specific group snapshot',
  })
  .input(
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      snapshot_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(v.string(), v.description('snapshot id')),
      image_snap_name: v.pipe(v.string(), v.description('image snapshot name')),
      image_snaps: v.pipe(v.array(v.object({})), v.description('image snapshots')),
      name: v.pipe(v.string(), v.description('snapshot name')),
      namespace_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('namespace type')),
      state: v.pipe(v.pipe(v.number(), v.integer()), v.description('snapshot state')),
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
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      snapshot_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          ),
        ),
      ),
      new_snap_name: v.optional(v.pipe(v.string(), v.description('New name for the snapshot'))),
    }),
  )
  .output(v.partial(v.object({})))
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
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      snapshot_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      pool_name: v.string(),
      group_name: v.string(),
      snapshot_name: v.string(),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameNamespace = os
  .route({ method: 'GET', path: '/api/block/pool/{pool_name}/namespace', tags: ['RbdNamespace'] })
  .input(v.object({ pool_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockPoolPoolNameNamespace = os
  .route({
    method: 'POST',
    path: '/api/block/pool/{pool_name}/namespace',
    tags: ['RbdNamespace'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ pool_name: v.string(), namespace: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockPoolPoolNameNamespaceNamespace = os
  .route({
    method: 'DELETE',
    path: '/api/block/pool/{pool_name}/namespace/{namespace}',
    tags: ['RbdNamespace'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ pool_name: v.string(), namespace: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfs = os
  .route({ method: 'GET', path: '/api/cephfs', tags: ['Cephfs'] })
  .output(v.object({}))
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
    v.object({
      data_pool: v.optional(v.string()),
      metadata_pool: v.optional(v.string()),
      name: v.string(),
      service_spec: v.string(),
    }),
  )
  .output(v.object({}))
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
    v.object({
      caps: v.pipe(v.string(), v.description('Path and given capabilities')),
      client_id: v.pipe(v.string(), v.description('Cephx user ID')),
      fs_name: v.pipe(v.string(), v.description('File system name')),
      root_squash: v.pipe(v.string(), v.description('File System Identifier')),
    }),
  )
  .output(v.object({}))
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
    v.object({
      fs_name: v.pipe(v.string(), v.description('File system name')),
      token: v.pipe(v.string(), v.description('Bootstrap token')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorDaemonStatus = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/daemon/status',
    tags: ['CephfsMirror'],
    summary: 'Get mirror daemon and peers information',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          daemon_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Daemon ID')),
          filesystems: v.pipe(
            v.array(
              v.object({
                directory_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Directory count'),
                ),
                filesystem_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Filesystem ID'),
                ),
                name: v.pipe(v.string(), v.description('Filesystem name')),
                peers: v.pipe(
                  v.array(
                    v.object({
                      remote: v.pipe(
                        v.object({
                          client_name: v.pipe(v.string(), v.description('Ceph client name')),
                          cluster_name: v.pipe(v.string(), v.description('Remote site name')),
                          fs_name: v.pipe(v.string(), v.description('Remote filesystem name')),
                        }),
                        v.description('Remote peer information'),
                      ),
                      stats: v.pipe(
                        v.object({
                          failure_count: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of sync failures'),
                          ),
                          recovery_count: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of peer recoveries'),
                          ),
                        }),
                        v.description('Peer statistics'),
                      ),
                      uuid: v.pipe(v.string(), v.description('Peer UUID')),
                    }),
                  ),
                  v.description('List of peer objects'),
                ),
              }),
            ),
            v.description('List of filesystems on daemon'),
          ),
        }),
      ),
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
    v.object({
      fs_name: v.pipe(v.string(), v.description('File system name')),
      path: v.pipe(v.string(), v.description('Directory path to mirror')),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ fs_name: v.string(), path: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorDirectoryFsName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/directory/{fs_name}',
    tags: ['CephfsMirror'],
    summary: 'List snapshot mirrored directories',
  })
  .input(v.object({ fs_name: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ fs_name: v.pipe(v.string(), v.description('File system name')) }))
  .output(v.object({}))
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
  .input(v.object({ fs_name: v.pipe(v.string(), v.description('File system name')) }))
  .output(v.partial(v.object({})))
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
    v.object({
      client_name: v.pipe(v.string(), v.description("Client entity's name")),
      fs_name: v.pipe(v.string(), v.description('File system name')),
      site_name: v.pipe(v.string(), v.description('Site name')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorFsName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/{fs_name}',
    tags: ['CephfsMirror'],
    summary: 'Get peers',
  })
  .input(v.object({ fs_name: v.string() }))
  .output(
    v.array(
      v.partial(
        v.object({
          uuid: v.pipe(
            v.object({
              client_name: v.pipe(v.string(), v.description('Ceph client name')),
              fs_name: v.pipe(v.string(), v.description('File system name')),
              site_name: v.pipe(v.string(), v.description('Remote site name')),
            }),
            v.description('Peer ID'),
          ),
        }),
      ),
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
  .input(v.object({ fs_name: v.string(), path: v.string() }))
  .output(
    v.object({
      checkpoints: v.pipe(
        v.array(
          v.object({
            created_at: v.pipe(v.string(), v.description('Checkpoint creation time')),
            error_msg: v.pipe(v.string(), v.description('Checkpoint error message')),
            snap_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Snapshot ID')),
            snap_name: v.pipe(v.string(), v.description('Snapshot name')),
            status: v.pipe(v.string(), v.description('Checkpoint status')),
            updated_at: v.pipe(v.string(), v.description('Checkpoint last update time')),
          }),
        ),
        v.description('Checkpoints for the directory'),
      ),
      dir_root: v.pipe(v.string(), v.description('Mirrored directory path')),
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
    v.object({
      fs_name: v.string(),
      path: v.pipe(v.string(), v.description('Mirrored directory path')),
      snap_name: v.pipe(v.string(), v.description('Snapshot name')),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ fs_name: v.string(), path: v.string(), snap_name: v.string() }))
  .output(v.object({}))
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
    v.object({
      fs_name: v.string(),
      path: v.pipe(v.string(), v.description('Mirrored directory path')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorFsNameStatus = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/{fs_name}/status',
    tags: ['CephfsMirror'],
    summary: 'Get snapshot mirror sync metrics',
  })
  .input(
    v.object({
      fs_name: v.string(),
      path: v.optional(v.string()),
      peer_id: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      metrics: v.pipe(
        v.object({
          '/dir_path': v.pipe(
            v.object({
              peer: v.pipe(
                v.object({
                  peer_uuid: v.pipe(
                    v.object({
                      current_syncing_snap: v.pipe(
                        v.object({
                          avg_read_throughput_bytes: v.pipe(
                            v.string(),
                            v.description('Average read throughput'),
                          ),
                          avg_write_throughput_bytes: v.pipe(
                            v.string(),
                            v.description('Average write throughput'),
                          ),
                          bytes: v.pipe(
                            v.object({
                              sync_bytes: v.pipe(v.string(), v.description('Bytes synced so far')),
                              sync_percent: v.pipe(
                                v.string(),
                                v.description('Sync completion percentage'),
                              ),
                              total_bytes: v.pipe(v.string(), v.description('Total bytes to sync')),
                            }),
                            v.description('Byte sync progress'),
                          ),
                          crawl: v.pipe(
                            v.object({
                              duration: v.pipe(v.string(), v.description('Phase duration')),
                              state: v.pipe(
                                v.string(),
                                v.description(
                                  'Phase state, e.g. completed, in-progress, or waiting',
                                ),
                              ),
                            }),
                            v.description('Directory crawl progress'),
                          ),
                          datasync_queue_wait: v.pipe(
                            v.object({
                              duration: v.pipe(v.string(), v.description('Phase duration')),
                              state: v.pipe(
                                v.string(),
                                v.description(
                                  'Phase state, e.g. completed, in-progress, or waiting',
                                ),
                              ),
                            }),
                            v.description('Data sync queue wait progress'),
                          ),
                          eta: v.pipe(
                            v.string(),
                            v.description('Estimated time remaining for the current sync'),
                          ),
                          files: v.pipe(
                            v.object({
                              sync_files: v.pipe(v.string(), v.description('Files synced so far')),
                              sync_percent: v.pipe(
                                v.string(),
                                v.description('Sync completion percentage'),
                              ),
                              total_files: v.pipe(v.string(), v.description('Total files to sync')),
                            }),
                            v.description('File sync progress'),
                          ),
                          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Snapshot ID')),
                          name: v.pipe(v.string(), v.description('Snapshot name')),
                          'sync-mode': v.pipe(
                            v.string(),
                            v.description('Snapshot sync mode: full or delta'),
                          ),
                        }),
                        v.description('Snapshot currently being synchronized'),
                      ),
                      failure_reason: v.pipe(
                        v.string(),
                        v.description('Last sync failure reason when state is failed'),
                      ),
                      last_synced_snap: v.pipe(
                        v.object({
                          crawl_duration: v.pipe(
                            v.string(),
                            v.description('Time taken to scan directory'),
                          ),
                          datasync_queue_wait_duration: v.pipe(
                            v.string(),
                            v.description('Time in data sync queue'),
                          ),
                          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Snapshot ID')),
                          name: v.pipe(v.string(), v.description('Snapshot name')),
                          sync_bytes: v.pipe(
                            v.string(),
                            v.description('Bytes synced for the snapshot'),
                          ),
                          sync_duration: v.pipe(
                            v.string(),
                            v.description('Snapshot sync duration'),
                          ),
                          sync_files: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of files synced for the snapshot'),
                          ),
                          sync_time_stamp: v.pipe(
                            v.string(),
                            v.description('Wall-clock time when the snapshot sync finished'),
                          ),
                        }),
                        v.description('Last successfully synchronized snapshot'),
                      ),
                      metrics_updated_at: v.pipe(
                        v.number(),
                        v.description('Wall-clock time when metrics were last updated'),
                      ),
                      snaps_deleted: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of snapshots deleted on the peer'),
                      ),
                      snaps_renamed: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of snapshots renamed on the peer'),
                      ),
                      snaps_synced: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of snapshots synchronized'),
                      ),
                      state: v.pipe(
                        v.string(),
                        v.description('Mirror sync state: idle, syncing, stale, or failed'),
                      ),
                    }),
                    v.description('Sync statistics keyed by peer UUID'),
                  ),
                }),
                v.description('Peer sync statistics for the mirrored directory'),
              ),
            }),
            v.description('Mirror directory metrics keyed by absolute path'),
          ),
        }),
        v.description('Snapshot mirror sync metrics grouped by mirrored directory path'),
      ),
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
  .input(v.object({ fs_name: v.string(), peer_uuid: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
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
    v.object({
      name: v.pipe(v.string(), v.description('Existing FS Name')),
      new_name: v.pipe(v.string(), v.description('New FS Name')),
    }),
  )
  .output(v.object({}))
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
    v.object({
      fs: v.string(),
      group: v.optional(v.string()),
      path: v.string(),
      retention_policy: v.optional(v.string()),
      snap_schedule: v.string(),
      start: v.string(),
      subvol: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSnapshotScheduleFs = os
  .route({
    method: 'GET',
    path: '/api/cephfs/snapshot/schedule/{fs}',
    tags: ['CephFSSnapshotSchedule'],
  })
  .input(
    v.object({
      fs: v.string(),
      path: v.optional(v.string()),
      recursive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSnapshotScheduleFsPath = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/snapshot/schedule/{fs}/{path}',
    tags: ['CephFSSnapshotSchedule'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      fs: v.string(),
      path: v.string(),
      group: v.optional(v.string()),
      retention_to_add: v.optional(v.string()),
      retention_to_remove: v.optional(v.string()),
      subvol: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      fs: v.string(),
      path: v.string(),
      group: v.optional(v.string()),
      schedule: v.string(),
      start: v.string(),
      subvol: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      fs: v.string(),
      path: v.string(),
      group: v.optional(v.string()),
      schedule: v.string(),
      start: v.string(),
      subvol: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      fs: v.string(),
      path: v.string(),
      schedule: v.string(),
      start: v.string(),
      retention_policy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      subvol: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSubvolume = os
  .route({
    method: 'POST',
    path: '/api/cephfs/subvolume',
    tags: ['CephFSSubvolume'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ subvol_name: v.string(), vol_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSubvolumeGroup = os
  .route({
    method: 'POST',
    path: '/api/cephfs/subvolume/group',
    tags: ['CephfsSubvolumeGroup'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ group_name: v.string(), vol_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
  })
  .input(
    v.object({
      vol_name: v.string(),
      info: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      vol_name: v.string(),
      group_name: v.string(),
      size: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ vol_name: v.string(), group_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeGroupVolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/group/{vol_name}/info',
    tags: ['CephfsSubvolumeGroup'],
  })
  .input(v.object({ vol_name: v.string(), group_name: v.string() }))
  .output(v.object({}))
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
    v.object({
      group_name: v.optional(v.string(), ''),
      snap_name: v.string(),
      subvol_name: v.string(),
      vol_name: v.string(),
    }),
  )
  .output(v.object({}))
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
    v.object({
      clone_name: v.string(),
      group_name: v.optional(v.string(), ''),
      snap_name: v.string(),
      subvol_name: v.string(),
      target_group_name: v.optional(v.string(), ''),
      vol_name: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeSnapshotVolNameSubvolName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}',
    tags: ['CephfsSubvolumeSnapshot'],
  })
  .input(
    v.object({
      vol_name: v.string(),
      subvol_name: v.string(),
      group_name: v.optional(v.string()),
      info: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      vol_name: v.string(),
      subvol_name: v.string(),
      snap_name: v.string(),
      group_name: v.optional(v.string()),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}/info',
    tags: ['CephfsSubvolumeSnapshot'],
  })
  .input(
    v.object({
      vol_name: v.string(),
      subvol_name: v.string(),
      snap_name: v.string(),
      group_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolName = os
  .route({ method: 'GET', path: '/api/cephfs/subvolume/{vol_name}', tags: ['CephFSSubvolume'] })
  .input(
    v.object({
      vol_name: v.string(),
      group_name: v.optional(v.string()),
      info: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeVolName = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/{vol_name}',
    tags: ['CephFSSubvolume'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      vol_name: v.string(),
      group_name: v.optional(v.optional(v.string(), '')),
      size: v.pipe(v.number(), v.integer()),
      subvol_name: v.string(),
    }),
  )
  .output(v.object({}))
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
    v.object({
      vol_name: v.string(),
      subvol_name: v.string(),
      group_name: v.optional(v.string()),
      retain_snapshots: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameExists = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/exists',
    tags: ['CephFSSubvolume'],
  })
  .input(v.object({ vol_name: v.string(), group_name: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/info',
    tags: ['CephFSSubvolume'],
  })
  .input(
    v.object({ vol_name: v.string(), subvol_name: v.string(), group_name: v.optional(v.string()) }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameSnapshotVisibility = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/snapshot-visibility',
    tags: ['CephFSSubvolume'],
  })
  .input(
    v.object({ vol_name: v.string(), subvol_name: v.string(), group_name: v.optional(v.string()) }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeVolNameSnapshotVisibility = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/{vol_name}/snapshot-visibility',
    tags: ['CephFSSubvolume'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      vol_name: v.string(),
      group_name: v.optional(v.optional(v.string(), '')),
      subvol_name: v.string(),
      value: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsId = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}', tags: ['Cephfs'] })
  .input(v.object({ fs_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsFsIdClientClientId = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/{fs_id}/client/{client_id}',
    tags: ['Cephfs'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ fs_id: v.string(), client_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdClients = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}/clients', tags: ['Cephfs'] })
  .input(v.object({ fs_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdGetRootDirectory = os
  .route({
    method: 'GET',
    path: '/api/cephfs/{fs_id}/get_root_directory',
    tags: ['Cephfs'],
    description:
      "\n        The root directory that can't be fetched using ls_dir (api).\n        :param fs_id: The filesystem identifier.\n        :return: The root directory\n        :rtype: dict\n        ",
  })
  .input(v.object({ fs_id: v.string() }))
  .output(v.object({}))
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
    v.object({
      fs_id: v.string(),
      path: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      depth: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdMdsCounters = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}/mds_counters', tags: ['Cephfs'] })
  .input(
    v.object({
      fs_id: v.string(),
      counters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ fs_id: v.string(), path: v.string() }))
  .output(
    v.object({
      max_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
      max_files: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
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
    v.object({
      fs_id: v.string(),
      max_bytes: v.optional(v.string()),
      max_files: v.optional(v.string()),
      path: v.string(),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ fs_id: v.string(), dst_path: v.string(), src_path: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ fs_id: v.string(), name: v.optional(v.string()), path: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ fs_id: v.string(), path: v.string(), name: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ fs_id: v.string(), path: v.string() }))
  .output(
    v.object({
      bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
      files: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
      subdirs: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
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
  .input(v.object({ fs_id: v.string(), path: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ fs_id: v.string(), path: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ fs_id: v.string(), path: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ fs_id: v.string(), buf: v.string(), path: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCluster = os
  .route({
    method: 'GET',
    path: '/api/cluster',
    tags: ['Cluster'],
    summary: 'Get the cluster status',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCluster = os
  .route({
    method: 'PUT',
    path: '/api/cluster',
    tags: ['Cluster'],
    summary: 'Update the cluster status',
    successDescription: 'Resource updated.',
  })
  .input(v.object({ status: v.pipe(v.string(), v.description('Cluster Status')) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUpgrade = os
  .route({
    method: 'GET',
    path: '/api/cluster/upgrade',
    tags: ['Upgrade'],
    summary: 'Get the available versions to upgrade',
  })
  .input(
    v.object({
      tags: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      image: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      show_all_versions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradePause = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/pause',
    tags: ['Upgrade'],
    summary: 'Pause the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradeResume = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/resume',
    tags: ['Upgrade'],
    summary: 'Resume the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(v.object({}))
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
    v.partial(
      v.object({
        daemon_types: v.string(),
        host_placement: v.string(),
        image: v.string(),
        limit: v.string(),
        services: v.string(),
        version: v.string(),
      }),
    ),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUpgradeStatus = os
  .route({
    method: 'GET',
    path: '/api/cluster/upgrade/status',
    tags: ['Upgrade'],
    summary: 'Get the cluster upgrade status',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradeStop = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/stop',
    tags: ['Upgrade'],
    summary: 'Stop the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUser = os
  .route({
    method: 'GET',
    path: '/api/cluster/user',
    tags: ['Cluster'],
    summary: 'Get list of ceph users',
    description: '\n        Get list of ceph users and its associated data\n        ',
  })
  .output(v.object({}))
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
    v.object({
      capabilities: v.optional(
        v.pipe(
          v.array(
            v.object({
              cap: v.pipe(v.string(), v.description('Capability to add; eg. allow *')),
              entity: v.pipe(v.string(), v.description('Entity to add')),
            }),
          ),
          v.description('List of capabilities to add to user_entity'),
        ),
      ),
      import_data: v.optional(v.string(), ''),
      user_entity: v.pipe(v.optional(v.string(), ''), v.description('Entity to add')),
    }),
  )
  .output(v.object({}))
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
    v.object({
      capabilities: v.optional(
        v.pipe(
          v.array(
            v.object({
              cap: v.pipe(v.string(), v.description('Capability to edit; eg. allow *')),
              entity: v.pipe(v.string(), v.description('Entity to edit')),
            }),
          ),
          v.description('List of updated capabilities to user_entity'),
        ),
      ),
      user_entity: v.pipe(v.optional(v.string(), ''), v.description('Entity to edit')),
    }),
  )
  .output(v.object({}))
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
    v.object({
      entities: v.pipe(v.array(v.string()), v.description('List of entities to export')),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ user_entities: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConf = os
  .route({ method: 'GET', path: '/api/cluster_conf', tags: ['ClusterConfiguration'] })
  .output(v.object({}))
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
    v.object({
      force_update: v.optional(
        v.pipe(v.boolean(), v.description('Force update the config option')),
      ),
      name: v.pipe(v.string(), v.description('Config option name')),
      value: v.pipe(
        v.array(
          v.object({
            section: v.pipe(
              v.string(),
              v.description('Section/Client where config needs to be updated'),
            ),
            value: v.pipe(v.string(), v.description('Value of the config option')),
          }),
        ),
        v.description('Section and Value of the config option'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterConf = os
  .route({
    method: 'PUT',
    path: '/api/cluster_conf',
    tags: ['ClusterConfiguration'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ options: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConfFilter = os
  .route({
    method: 'GET',
    path: '/api/cluster_conf/filter',
    tags: ['ClusterConfiguration'],
    summary: 'Get Cluster Configuration by name',
  })
  .input(
    v.object({
      names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          can_update_at_runtime: v.pipe(
            v.boolean(),
            v.description('Check if can update at runtime'),
          ),
          daemon_default: v.pipe(v.string(), v.description('Daemon specific default value')),
          default: v.pipe(v.string(), v.description('Default value for the config option')),
          desc: v.pipe(v.string(), v.description('Description of the configuration')),
          enum_values: v.pipe(v.array(v.string()), v.description('List of enums allowed')),
          flags: v.pipe(v.array(v.string()), v.description('List of flags associated')),
          level: v.pipe(v.string(), v.description('Config option level')),
          long_desc: v.pipe(v.string(), v.description('Elaborated description')),
          max: v.pipe(v.string(), v.description('Maximum value')),
          min: v.pipe(v.string(), v.description('Minimum value')),
          name: v.pipe(v.string(), v.description('Name of the config option')),
          see_also: v.pipe(v.array(v.string()), v.description('Related config options')),
          services: v.pipe(
            v.array(v.string()),
            v.description('Services associated with the config option'),
          ),
          tags: v.pipe(v.array(v.string()), v.description('Tags associated with the cluster')),
          type: v.pipe(v.string(), v.description('Config option type')),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConfName = os
  .route({ method: 'GET', path: '/api/cluster_conf/{name}', tags: ['ClusterConfiguration'] })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiClusterConfName = os
  .route({
    method: 'DELETE',
    path: '/api/cluster_conf/{name}',
    tags: ['ClusterConfiguration'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ name: v.string(), section: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCrushRule = os
  .route({
    method: 'GET',
    path: '/api/crush_rule',
    tags: ['CrushRule'],
    summary: 'List Crush Rule Configuration',
  })
  .output(
    v.object({
      max_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum size of Rule')),
      min_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Minimum size of Rule')),
      rule_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Rule ID')),
      rule_name: v.pipe(v.string(), v.description('Rule Name')),
      ruleset: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('RuleSet related to the rule'),
      ),
      steps: v.pipe(v.array(v.object({})), v.description('Steps included in the rule')),
      type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Type of Rule')),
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
    v.object({
      device_class: v.optional(v.string()),
      failure_domain: v.string(),
      name: v.string(),
      pool_type: v.optional(v.string(), 'replication'),
      profile: v.optional(v.string()),
      root: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCrushRuleName = os
  .route({ method: 'GET', path: '/api/crush_rule/{name}', tags: ['CrushRule'] })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCrushRuleName = os
  .route({
    method: 'DELETE',
    path: '/api/crush_rule/{name}',
    tags: ['CrushRule'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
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
    v.object({
      daemon_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDaemonDaemonName = os
  .route({
    method: 'PUT',
    path: '/api/daemon/{daemon_name}',
    tags: ['Daemon'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      daemon_name: v.string(),
      action: v.optional(v.optional(v.string(), '')),
      container_image: v.optional(v.string()),
      force: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiErasureCodeProfile = os
  .route({
    method: 'GET',
    path: '/api/erasure_code_profile',
    tags: ['ErasureCodeProfile'],
    summary: 'List Erasure Code Profile Information',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          'crush-failure-domain': v.pipe(v.string(), v.description('')),
          k: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of data chunks')),
          m: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of coding chunks')),
          name: v.pipe(v.string(), v.description('Name of the profile')),
          plugin: v.pipe(v.string(), v.description('Plugin Info')),
          technique: v.pipe(v.string(), v.description('')),
        }),
      ),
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
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiErasureCodeProfileName = os
  .route({ method: 'GET', path: '/api/erasure_code_profile/{name}', tags: ['ErasureCodeProfile'] })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiErasureCodeProfileName = os
  .route({
    method: 'DELETE',
    path: '/api/erasure_code_profile/{name}',
    tags: ['ErasureCodeProfile'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeatureToggles = os
  .route({
    method: 'GET',
    path: '/api/feature_toggles',
    tags: ['FeatureTogglesEndpoint'],
    summary: 'Get List Of Features',
  })
  .output(
    v.object({
      cephfs: v.pipe(v.boolean(), v.description('')),
      iscsi: v.pipe(v.boolean(), v.description('')),
      mirroring: v.pipe(v.boolean(), v.description('')),
      nfs: v.pipe(v.boolean(), v.description('')),
      rbd: v.pipe(v.boolean(), v.description('')),
      rgw: v.pipe(v.boolean(), v.description('')),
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
  .output(v.object({}))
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
    v.object({
      api_key: v.optional(v.string()),
      description: v.string(),
      project: v.string(),
      subject: v.string(),
      tracker: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeedbackApiKey = os
  .route({
    method: 'GET',
    path: '/api/feedback/api_key',
    tags: ['Report'],
    description: '\n        Returns Ceph tracker API key.\n        ',
  })
  .output(v.object({}))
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
  .input(v.object({ api_key: v.string() }))
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGrafanaDashboards = os
  .route({
    method: 'POST',
    path: '/api/grafana/dashboards',
    tags: ['Grafana'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrafanaUrl = os
  .route({
    method: 'GET',
    path: '/api/grafana/url',
    tags: ['Grafana'],
    summary: 'List Grafana URL Instance',
  })
  .output(v.object({ instance: v.pipe(v.string(), v.description('grafana instance')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrafanaValidationParams = os
  .route({ method: 'GET', path: '/api/grafana/validation/{params}', tags: ['Grafana'] })
  .input(v.object({ params: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareCompression = os
  .route({
    method: 'GET',
    path: '/api/hardware/compression',
    tags: ['Hardware'],
    summary: 'Retrieve cluster-wide FCM hardware compression statistics',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareHosts = os
  .route({
    method: 'GET',
    path: '/api/hardware/hosts',
    tags: ['Hardware'],
    summary: 'List the hardware of all hosts with node-proxy data, paginated.',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          compression: v.pipe(
            v.object({
              compression_ratio: v.pipe(v.number(), v.description('Logical / physical bytes used')),
              efficiency_percent: v.pipe(v.number(), v.description('Space saved, in percent')),
              fcm_drive_count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of FCM drives'),
              ),
              log_util_percent: v.pipe(v.number(), v.description('Logical space used, in percent')),
              phy_util_percent: v.pipe(
                v.number(),
                v.description('Physical space used, in percent'),
              ),
              savings_bytes: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Logical minus physical bytes used'),
              ),
            }),
            v.description(
              'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
            ),
          ),
          firmware: v.pipe(
            v.array(v.object({})),
            v.description('Installed firmware: name -> version'),
          ),
          health: v.pipe(
            v.string(),
            v.description('Worst health of the categories that have components'),
          ),
          hostname: v.pipe(v.string(), v.description('Host name')),
          sn: v.pipe(v.string(), v.description('Serial number')),
          status: v.pipe(
            v.object({
              fans: v.pipe(
                v.object({
                  components: v.pipe(
                    v.array(
                      v.object({
                        chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                        health: v.pipe(
                          v.string(),
                          v.description('OK, Unknown, Warning or Critical'),
                        ),
                        id: v.pipe(v.string(), v.description('Component id')),
                        state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                      }),
                    ),
                    v.description('Components; each also carries the fields its category reports'),
                  ),
                  critical: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Critical'),
                  ),
                  health: v.pipe(
                    v.string(),
                    v.description(
                      'Worst health of the components: OK, Unknown, Warning or Critical',
                    ),
                  ),
                  ok: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health OK'),
                  ),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of components'),
                  ),
                  unknown: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components whose health is not reported'),
                  ),
                  warning: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Warning'),
                  ),
                }),
                v.description('fans components'),
              ),
              memory: v.pipe(
                v.object({
                  components: v.pipe(
                    v.array(
                      v.object({
                        chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                        health: v.pipe(
                          v.string(),
                          v.description('OK, Unknown, Warning or Critical'),
                        ),
                        id: v.pipe(v.string(), v.description('Component id')),
                        state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                      }),
                    ),
                    v.description('Components; each also carries the fields its category reports'),
                  ),
                  critical: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Critical'),
                  ),
                  health: v.pipe(
                    v.string(),
                    v.description(
                      'Worst health of the components: OK, Unknown, Warning or Critical',
                    ),
                  ),
                  ok: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health OK'),
                  ),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of components'),
                  ),
                  unknown: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components whose health is not reported'),
                  ),
                  warning: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Warning'),
                  ),
                }),
                v.description('memory components'),
              ),
              network: v.pipe(
                v.object({
                  components: v.pipe(
                    v.array(
                      v.object({
                        chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                        health: v.pipe(
                          v.string(),
                          v.description('OK, Unknown, Warning or Critical'),
                        ),
                        id: v.pipe(v.string(), v.description('Component id')),
                        state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                      }),
                    ),
                    v.description('Components; each also carries the fields its category reports'),
                  ),
                  critical: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Critical'),
                  ),
                  health: v.pipe(
                    v.string(),
                    v.description(
                      'Worst health of the components: OK, Unknown, Warning or Critical',
                    ),
                  ),
                  ok: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health OK'),
                  ),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of components'),
                  ),
                  unknown: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components whose health is not reported'),
                  ),
                  warning: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Warning'),
                  ),
                }),
                v.description('network components'),
              ),
              power: v.pipe(
                v.object({
                  components: v.pipe(
                    v.array(
                      v.object({
                        chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                        health: v.pipe(
                          v.string(),
                          v.description('OK, Unknown, Warning or Critical'),
                        ),
                        id: v.pipe(v.string(), v.description('Component id')),
                        state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                      }),
                    ),
                    v.description('Components; each also carries the fields its category reports'),
                  ),
                  critical: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Critical'),
                  ),
                  health: v.pipe(
                    v.string(),
                    v.description(
                      'Worst health of the components: OK, Unknown, Warning or Critical',
                    ),
                  ),
                  ok: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health OK'),
                  ),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of components'),
                  ),
                  unknown: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components whose health is not reported'),
                  ),
                  warning: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Warning'),
                  ),
                }),
                v.description('power components'),
              ),
              processors: v.pipe(
                v.object({
                  components: v.pipe(
                    v.array(
                      v.object({
                        chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                        health: v.pipe(
                          v.string(),
                          v.description('OK, Unknown, Warning or Critical'),
                        ),
                        id: v.pipe(v.string(), v.description('Component id')),
                        state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                      }),
                    ),
                    v.description('Components; each also carries the fields its category reports'),
                  ),
                  critical: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Critical'),
                  ),
                  health: v.pipe(
                    v.string(),
                    v.description(
                      'Worst health of the components: OK, Unknown, Warning or Critical',
                    ),
                  ),
                  ok: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health OK'),
                  ),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of components'),
                  ),
                  unknown: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components whose health is not reported'),
                  ),
                  warning: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Warning'),
                  ),
                }),
                v.description('processors components'),
              ),
              storage: v.pipe(
                v.object({
                  components: v.pipe(
                    v.array(
                      v.object({
                        chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                        health: v.pipe(
                          v.string(),
                          v.description('OK, Unknown, Warning or Critical'),
                        ),
                        id: v.pipe(v.string(), v.description('Component id')),
                        state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                      }),
                    ),
                    v.description('Components; each also carries the fields its category reports'),
                  ),
                  critical: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Critical'),
                  ),
                  health: v.pipe(
                    v.string(),
                    v.description(
                      'Worst health of the components: OK, Unknown, Warning or Critical',
                    ),
                  ),
                  ok: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health OK'),
                  ),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of components'),
                  ),
                  unknown: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components whose health is not reported'),
                  ),
                  warning: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Warning'),
                  ),
                }),
                v.description('storage components'),
              ),
              temperatures: v.pipe(
                v.object({
                  components: v.pipe(
                    v.array(
                      v.object({
                        chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                        health: v.pipe(
                          v.string(),
                          v.description('OK, Unknown, Warning or Critical'),
                        ),
                        id: v.pipe(v.string(), v.description('Component id')),
                        state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                      }),
                    ),
                    v.description('Components; each also carries the fields its category reports'),
                  ),
                  critical: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Critical'),
                  ),
                  health: v.pipe(
                    v.string(),
                    v.description(
                      'Worst health of the components: OK, Unknown, Warning or Critical',
                    ),
                  ),
                  ok: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health OK'),
                  ),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of components'),
                  ),
                  unknown: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components whose health is not reported'),
                  ),
                  warning: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Components with health Warning'),
                  ),
                }),
                v.description('temperatures components'),
              ),
            }),
            v.description('Hardware per category'),
          ),
        }),
      ),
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
  .input(v.object({ hostname: v.string() }))
  .output(
    v.object({
      compression: v.pipe(
        v.object({
          compression_ratio: v.pipe(v.number(), v.description('Logical / physical bytes used')),
          efficiency_percent: v.pipe(v.number(), v.description('Space saved, in percent')),
          fcm_drive_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of FCM drives'),
          ),
          log_util_percent: v.pipe(v.number(), v.description('Logical space used, in percent')),
          phy_util_percent: v.pipe(v.number(), v.description('Physical space used, in percent')),
          savings_bytes: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Logical minus physical bytes used'),
          ),
        }),
        v.description(
          'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
        ),
      ),
      firmware: v.pipe(v.array(v.object({})), v.description('Installed firmware: name -> version')),
      health: v.pipe(
        v.string(),
        v.description('Worst health of the categories that have components'),
      ),
      hostname: v.pipe(v.string(), v.description('Host name')),
      sn: v.pipe(v.string(), v.description('Serial number')),
      status: v.pipe(
        v.object({
          fans: v.pipe(
            v.object({
              components: v.pipe(
                v.array(
                  v.object({
                    chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                    health: v.pipe(v.string(), v.description('OK, Unknown, Warning or Critical')),
                    id: v.pipe(v.string(), v.description('Component id')),
                    state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                  }),
                ),
                v.description('Components; each also carries the fields its category reports'),
              ),
              critical: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Critical'),
              ),
              health: v.pipe(
                v.string(),
                v.description('Worst health of the components: OK, Unknown, Warning or Critical'),
              ),
              ok: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health OK'),
              ),
              total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of components')),
              unknown: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components whose health is not reported'),
              ),
              warning: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Warning'),
              ),
            }),
            v.description('fans components'),
          ),
          memory: v.pipe(
            v.object({
              components: v.pipe(
                v.array(
                  v.object({
                    chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                    health: v.pipe(v.string(), v.description('OK, Unknown, Warning or Critical')),
                    id: v.pipe(v.string(), v.description('Component id')),
                    state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                  }),
                ),
                v.description('Components; each also carries the fields its category reports'),
              ),
              critical: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Critical'),
              ),
              health: v.pipe(
                v.string(),
                v.description('Worst health of the components: OK, Unknown, Warning or Critical'),
              ),
              ok: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health OK'),
              ),
              total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of components')),
              unknown: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components whose health is not reported'),
              ),
              warning: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Warning'),
              ),
            }),
            v.description('memory components'),
          ),
          network: v.pipe(
            v.object({
              components: v.pipe(
                v.array(
                  v.object({
                    chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                    health: v.pipe(v.string(), v.description('OK, Unknown, Warning or Critical')),
                    id: v.pipe(v.string(), v.description('Component id')),
                    state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                  }),
                ),
                v.description('Components; each also carries the fields its category reports'),
              ),
              critical: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Critical'),
              ),
              health: v.pipe(
                v.string(),
                v.description('Worst health of the components: OK, Unknown, Warning or Critical'),
              ),
              ok: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health OK'),
              ),
              total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of components')),
              unknown: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components whose health is not reported'),
              ),
              warning: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Warning'),
              ),
            }),
            v.description('network components'),
          ),
          power: v.pipe(
            v.object({
              components: v.pipe(
                v.array(
                  v.object({
                    chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                    health: v.pipe(v.string(), v.description('OK, Unknown, Warning or Critical')),
                    id: v.pipe(v.string(), v.description('Component id')),
                    state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                  }),
                ),
                v.description('Components; each also carries the fields its category reports'),
              ),
              critical: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Critical'),
              ),
              health: v.pipe(
                v.string(),
                v.description('Worst health of the components: OK, Unknown, Warning or Critical'),
              ),
              ok: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health OK'),
              ),
              total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of components')),
              unknown: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components whose health is not reported'),
              ),
              warning: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Warning'),
              ),
            }),
            v.description('power components'),
          ),
          processors: v.pipe(
            v.object({
              components: v.pipe(
                v.array(
                  v.object({
                    chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                    health: v.pipe(v.string(), v.description('OK, Unknown, Warning or Critical')),
                    id: v.pipe(v.string(), v.description('Component id')),
                    state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                  }),
                ),
                v.description('Components; each also carries the fields its category reports'),
              ),
              critical: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Critical'),
              ),
              health: v.pipe(
                v.string(),
                v.description('Worst health of the components: OK, Unknown, Warning or Critical'),
              ),
              ok: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health OK'),
              ),
              total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of components')),
              unknown: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components whose health is not reported'),
              ),
              warning: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Warning'),
              ),
            }),
            v.description('processors components'),
          ),
          storage: v.pipe(
            v.object({
              components: v.pipe(
                v.array(
                  v.object({
                    chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                    health: v.pipe(v.string(), v.description('OK, Unknown, Warning or Critical')),
                    id: v.pipe(v.string(), v.description('Component id')),
                    state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                  }),
                ),
                v.description('Components; each also carries the fields its category reports'),
              ),
              critical: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Critical'),
              ),
              health: v.pipe(
                v.string(),
                v.description('Worst health of the components: OK, Unknown, Warning or Critical'),
              ),
              ok: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health OK'),
              ),
              total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of components')),
              unknown: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components whose health is not reported'),
              ),
              warning: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Warning'),
              ),
            }),
            v.description('storage components'),
          ),
          temperatures: v.pipe(
            v.object({
              components: v.pipe(
                v.array(
                  v.object({
                    chassis_id: v.pipe(v.string(), v.description('Chassis id')),
                    health: v.pipe(v.string(), v.description('OK, Unknown, Warning or Critical')),
                    id: v.pipe(v.string(), v.description('Component id')),
                    state: v.pipe(v.string(), v.description('Redfish state, e.g. Enabled')),
                  }),
                ),
                v.description('Components; each also carries the fields its category reports'),
              ),
              critical: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Critical'),
              ),
              health: v.pipe(
                v.string(),
                v.description('Worst health of the components: OK, Unknown, Warning or Critical'),
              ),
              ok: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health OK'),
              ),
              total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of components')),
              unknown: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components whose health is not reported'),
              ),
              warning: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Components with health Warning'),
              ),
            }),
            v.description('temperatures components'),
          ),
        }),
        v.description('Hardware per category'),
      ),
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
    v.object({
      categories: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      hostname: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthFull = os
  .route({
    method: 'GET',
    path: '/api/health/full',
    tags: ['Health'],
    summary: "Get Cluster's detailed health report",
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetClusterCapacity = os
  .route({ method: 'GET', path: '/api/health/get_cluster_capacity', tags: ['Health'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetClusterFsid = os
  .route({ method: 'GET', path: '/api/health/get_cluster_fsid', tags: ['Health'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetTelemetryStatus = os
  .route({ method: 'GET', path: '/api/health/get_telemetry_status', tags: ['Health'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthMinimal = os
  .route({
    method: 'GET',
    path: '/api/health/minimal',
    tags: ['Health'],
    summary: "Get Cluster's health report with lesser details",
  })
  .output(
    v.object({
      client_perf: v.pipe(
        v.object({
          read_bytes_sec: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          read_op_per_sec: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          recovering_bytes_per_sec: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          write_bytes_sec: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          write_op_per_sec: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
        v.description(''),
      ),
      df: v.pipe(
        v.object({
          stats: v.pipe(
            v.object({
              total_avail_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              total_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              total_used_raw_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
        }),
        v.description(''),
      ),
      fs_map: v.pipe(
        v.object({
          filesystems: v.pipe(
            v.array(
              v.object({
                mdsmap: v.pipe(
                  v.object({
                    balancer: v.pipe(v.string(), v.description('')),
                    btime: v.pipe(v.string(), v.description('')),
                    compat: v.pipe(
                      v.object({
                        compat: v.pipe(v.string(), v.description('')),
                        incompat: v.pipe(v.string(), v.description('')),
                        ro_compat: v.pipe(v.string(), v.description('')),
                      }),
                      v.description(''),
                    ),
                    created: v.pipe(v.string(), v.description('')),
                    damaged: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
                    data_pools: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
                    enabled: v.pipe(v.boolean(), v.description('')),
                    epoch: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    ever_allowed_features: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    explicitly_allowed_features: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    failed: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
                    flags: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    fs_name: v.pipe(v.string(), v.description('')),
                    in: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
                    info: v.pipe(v.string(), v.description('')),
                    last_failure: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    last_failure_osd_epoch: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    max_file_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    max_mds: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    metadata_pool: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    modified: v.pipe(v.string(), v.description('')),
                    required_client_features: v.pipe(v.string(), v.description('')),
                    root: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    session_autoclose: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    session_timeout: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    standby_count_wanted: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    stopped: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
                    tableserver: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    up: v.pipe(v.string(), v.description('')),
                  }),
                  v.description(''),
                ),
                standbys: v.pipe(v.string(), v.description('')),
              }),
            ),
            v.description(''),
          ),
        }),
        v.description(''),
      ),
      health: v.pipe(
        v.object({
          checks: v.pipe(v.string(), v.description('')),
          mutes: v.pipe(v.string(), v.description('')),
          status: v.pipe(v.string(), v.description('')),
        }),
        v.description(''),
      ),
      hosts: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
      iscsi_daemons: v.pipe(
        v.object({
          down: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          up: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
        v.description(''),
      ),
      mgr_map: v.pipe(
        v.object({
          active_name: v.pipe(v.string(), v.description('')),
          standbys: v.pipe(v.string(), v.description('')),
        }),
        v.description(''),
      ),
      mon_status: v.pipe(
        v.object({
          monmap: v.pipe(
            v.object({ mons: v.pipe(v.string(), v.description('')) }),
            v.description(''),
          ),
          quorum: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
        }),
        v.description(''),
      ),
      osd_map: v.pipe(
        v.object({
          osds: v.pipe(
            v.array(
              v.object({
                in: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                up: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              }),
            ),
            v.description(''),
          ),
        }),
        v.description(''),
      ),
      pg_info: v.pipe(
        v.object({
          object_stats: v.pipe(
            v.object({
              num_object_copies: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_objects: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_objects_degraded: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_objects_misplaced: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_objects_unfound: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
          pgs_per_osd: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          statuses: v.pipe(v.string(), v.description('')),
        }),
        v.description(''),
      ),
      pools: v.pipe(v.string(), v.description('')),
      rgw: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
      scrub_status: v.pipe(v.string(), v.description('')),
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
    v.object({
      fsid: v.pipe(v.string(), v.description('Cluster filesystem ID')),
      fsmap: v.pipe(
        v.object({
          num_active: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of active mds'),
          ),
          num_standbys: v.pipe(v.pipe(v.number(), v.integer()), v.description('Standby MDS count')),
        }),
        v.description('Filesystem map details'),
      ),
      health: v.pipe(
        v.object({
          checks: v.pipe(
            v.object({
              '<check_name>': v.pipe(
                v.object({
                  muted: v.pipe(v.boolean(), v.description('Whether the check is muted')),
                  severity: v.pipe(v.string(), v.description('Health severity level')),
                  summary: v.pipe(
                    v.object({
                      count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Occurrence count'),
                      ),
                      message: v.pipe(v.string(), v.description('Human-readable summary')),
                    }),
                    v.description('Summary details'),
                  ),
                }),
                v.description('Individual health check object'),
              ),
            }),
            v.description('Health checks keyed by name'),
          ),
          mutes: v.pipe(v.array(v.string()), v.description('List of muted check names')),
          status: v.pipe(v.string(), v.description('Overall health status')),
        }),
        v.description('Cluster health overview'),
      ),
      mgrmap: v.pipe(
        v.object({
          num_active: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of active managers'),
          ),
          num_standbys: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Standby manager count'),
          ),
        }),
        v.description('Manager map details'),
      ),
      monmap: v.pipe(
        v.object({
          num_mons: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of monitors')),
          quorum: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('List of monitors in quorum'),
          ),
        }),
        v.description('Monitor map details'),
      ),
      num_hosts: v.pipe(v.pipe(v.number(), v.integer()), v.description('Count of hosts')),
      num_hosts_available: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of available hosts'),
      ),
      num_iscsi_gateways: v.pipe(
        v.object({
          down: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of iSCSI gateways not running'),
          ),
          up: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of iSCSI gateways running'),
          ),
        }),
        v.description('Iscsi gateways status'),
      ),
      num_rgw_gateways: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of RGW gateway daemons running'),
      ),
      osdmap: v.pipe(
        v.object({
          in: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of OSDs in')),
          num_osds: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total OSD count')),
          up: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of OSDs up')),
        }),
        v.description('OSD map details'),
      ),
      pgmap: v.pipe(
        v.object({
          bytes_total: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total capacity in bytes'),
          ),
          bytes_used: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Used capacity in bytes'),
          ),
          num_pgs: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total PG count')),
          num_pools: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pools')),
          pgs_by_state: v.pipe(
            v.array(
              v.object({
                count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Count of PGs in this state'),
                ),
                state_name: v.pipe(v.string(), v.description('Placement group state')),
              }),
            ),
            v.description('List of PG counts by state'),
          ),
          recovering_bytes_per_sec: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total recovery in bytes'),
          ),
        }),
        v.description('Placement group map details'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHost = os
  .route({ method: 'GET', path: '/api/host', tags: ['Host'], summary: 'List Host Specifications' })
  .input(
    v.object({
      sources: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      facts: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      include_service_instances: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.object({
      addr: v.pipe(v.string(), v.description('Host address')),
      ceph_version: v.pipe(v.string(), v.description('Ceph version')),
      hostname: v.pipe(v.string(), v.description('Hostname')),
      labels: v.pipe(v.array(v.string()), v.description('Labels related to the host')),
      service_instances: v.pipe(
        v.array(
          v.object({
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of instances of the service'),
            ),
            type: v.pipe(v.string(), v.description('type of service')),
          }),
        ),
        v.description('Service instances related to the host'),
      ),
      service_type: v.pipe(v.string(), v.description('')),
      services: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.string(), v.description('Service Id')),
            type: v.pipe(v.string(), v.description('type of service')),
          }),
        ),
        v.description('Services related to the host'),
      ),
      sources: v.pipe(
        v.object({
          ceph: v.pipe(v.boolean(), v.description('')),
          orchestrator: v.pipe(v.boolean(), v.description('')),
        }),
        v.description('Host Sources'),
      ),
      status: v.pipe(v.string(), v.description('')),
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
    v.object({
      addr: v.optional(v.pipe(v.string(), v.description('Network Address'))),
      hostname: v.pipe(v.string(), v.description('Hostname')),
      labels: v.optional(v.pipe(v.array(v.string()), v.description('Host Labels'))),
      status: v.optional(v.pipe(v.string(), v.description('Host Status'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostname = os
  .route({
    method: 'GET',
    path: '/api/host/{hostname}',
    tags: ['Host'],
    description:
      '\n        Get the specified host.\n        :raises: cherrypy.HTTPError: If host not found.\n        ',
  })
  .input(v.object({ hostname: v.string() }))
  .output(v.object({}))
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
    v.object({
      hostname: v.string(),
      drain: v.optional(v.pipe(v.optional(v.boolean(), false), v.description('Drain Host'))),
      force: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Force Enter Maintenance')),
      ),
      labels: v.optional(v.pipe(v.array(v.string()), v.description('Host Labels'))),
      maintenance: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Enter/Exit Maintenance')),
      ),
      update_labels: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Update Labels')),
      ),
    }),
  )
  .output(v.partial(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiHostHostname = os
  .route({
    method: 'DELETE',
    path: '/api/host/{hostname}',
    tags: ['Host'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ hostname: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameDaemons = os
  .route({ method: 'GET', path: '/api/host/{hostname}/daemons', tags: ['Host'] })
  .input(v.object({ hostname: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameDevices = os
  .route({ method: 'GET', path: '/api/host/{hostname}/devices', tags: ['Host'] })
  .input(v.object({ hostname: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ hostname: v.string(), device: v.string(), duration: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameInventory = os
  .route({
    method: 'GET',
    path: '/api/host/{hostname}/inventory',
    tags: ['Host'],
    summary: 'Get inventory of a host',
  })
  .input(
    v.object({
      hostname: v.string(),
      refresh: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      addr: v.pipe(v.string(), v.description('Host address')),
      devices: v.pipe(
        v.array(
          v.object({
            available: v.pipe(
              v.boolean(),
              v.description('If the device can be provisioned to an OSD'),
            ),
            device_id: v.pipe(v.string(), v.description("Device's udev ID")),
            human_readable_type: v.pipe(v.string(), v.description('Device type. ssd or hdd')),
            lsm_data: v.pipe(
              v.object({
                errors: v.pipe(v.array(v.string()), v.description('')),
                health: v.pipe(v.string(), v.description('')),
                ledSupport: v.pipe(
                  v.object({
                    FAILstatus: v.pipe(v.string(), v.description('')),
                    FAILsupport: v.pipe(v.string(), v.description('')),
                    IDENTstatus: v.pipe(v.string(), v.description('')),
                    IDENTsupport: v.pipe(v.string(), v.description('')),
                  }),
                  v.description(''),
                ),
                linkSpeed: v.pipe(v.string(), v.description('')),
                mediaType: v.pipe(v.string(), v.description('')),
                rpm: v.pipe(v.string(), v.description('')),
                serialNum: v.pipe(v.string(), v.description('')),
                transport: v.pipe(v.string(), v.description('')),
              }),
              v.description(''),
            ),
            lvs: v.pipe(
              v.array(
                v.object({
                  block_uuid: v.pipe(v.string(), v.description('')),
                  cluster_fsid: v.pipe(v.string(), v.description('')),
                  cluster_name: v.pipe(v.string(), v.description('')),
                  name: v.pipe(v.string(), v.description('')),
                  osd_fsid: v.pipe(v.string(), v.description('')),
                  osd_id: v.pipe(v.string(), v.description('')),
                  osdspec_affinity: v.pipe(v.string(), v.description('')),
                  type: v.pipe(v.string(), v.description('')),
                }),
              ),
              v.description(''),
            ),
            osd_ids: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description('Device OSD IDs'),
            ),
            path: v.pipe(v.string(), v.description('Device path')),
            rejected_reasons: v.pipe(v.array(v.string()), v.description('')),
            sys_api: v.pipe(
              v.object({
                human_readable_size: v.pipe(v.string(), v.description('')),
                locked: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                model: v.pipe(v.string(), v.description('')),
                nr_requests: v.pipe(v.string(), v.description('')),
                partitions: v.pipe(
                  v.object({
                    partition_name: v.pipe(
                      v.object({
                        holders: v.pipe(v.array(v.string()), v.description('')),
                        human_readable_size: v.pipe(v.string(), v.description('')),
                        sectors: v.pipe(v.string(), v.description('')),
                        sectorsize: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                        size: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                        start: v.pipe(v.string(), v.description('')),
                      }),
                      v.description(''),
                    ),
                  }),
                  v.description(''),
                ),
                path: v.pipe(v.string(), v.description('')),
                removable: v.pipe(v.string(), v.description('')),
                rev: v.pipe(v.string(), v.description('')),
                ro: v.pipe(v.string(), v.description('')),
                rotational: v.pipe(v.string(), v.description('')),
                sas_address: v.pipe(v.string(), v.description('')),
                sas_device_handle: v.pipe(v.string(), v.description('')),
                scheduler_mode: v.pipe(v.string(), v.description('')),
                sectors: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                sectorsize: v.pipe(v.string(), v.description('')),
                size: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                support_discard: v.pipe(v.string(), v.description('')),
                vendor: v.pipe(v.string(), v.description('')),
              }),
              v.description(''),
            ),
          }),
        ),
        v.description('Host devices'),
      ),
      labels: v.pipe(v.array(v.string()), v.description('Host labels')),
      name: v.pipe(v.string(), v.description('Hostname')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameSmart = os
  .route({ method: 'GET', path: '/api/host/{hostname}/smart', tags: ['Host'] })
  .input(v.object({ hostname: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiDiscoveryauth = os
  .route({
    method: 'GET',
    path: '/api/iscsi/discoveryauth',
    tags: ['Iscsi'],
    summary: 'Get Iscsi discoveryauth Details',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          mutual_password: v.pipe(v.string(), v.description('')),
          mutual_user: v.pipe(v.string(), v.description('')),
          password: v.pipe(v.string(), v.description('password')),
          user: v.pipe(v.string(), v.description('username')),
        }),
      ),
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
    v.object({
      user: v.string(),
      password: v.string(),
      mutual_user: v.string(),
      mutual_password: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiTarget = os
  .route({ method: 'GET', path: '/api/iscsi/target', tags: ['IscsiTarget'] })
  .output(v.object({}))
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
    v.partial(
      v.object({
        acl_enabled: v.string(),
        auth: v.string(),
        clients: v.string(),
        disks: v.string(),
        groups: v.string(),
        portals: v.string(),
        target_controls: v.string(),
        target_iqn: v.string(),
      }),
    ),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiTargetTargetIqn = os
  .route({ method: 'GET', path: '/api/iscsi/target/{target_iqn}', tags: ['IscsiTarget'] })
  .input(v.object({ target_iqn: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiIscsiTargetTargetIqn = os
  .route({
    method: 'PUT',
    path: '/api/iscsi/target/{target_iqn}',
    tags: ['IscsiTarget'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      target_iqn: v.string(),
      acl_enabled: v.optional(v.string()),
      auth: v.optional(v.string()),
      clients: v.optional(v.string()),
      disks: v.optional(v.string()),
      groups: v.optional(v.string()),
      new_target_iqn: v.optional(v.string()),
      portals: v.optional(v.string()),
      target_controls: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiIscsiTargetTargetIqn = os
  .route({
    method: 'DELETE',
    path: '/api/iscsi/target/{target_iqn}',
    tags: ['IscsiTarget'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ target_iqn: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogsAll = os
  .route({
    method: 'GET',
    path: '/api/logs/all',
    tags: ['Logs'],
    summary: 'Display Logs Configuration',
  })
  .output(
    v.object({
      audit_log: v.pipe(
        v.array(
          v.object({
            addrs: v.pipe(
              v.object({
                addrvec: v.pipe(
                  v.array(
                    v.object({
                      addr: v.pipe(v.string(), v.description('IP Address')),
                      nonce: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                      type: v.pipe(v.string(), v.description('')),
                    }),
                  ),
                  v.description(''),
                ),
              }),
              v.description(''),
            ),
            channel: v.pipe(v.string(), v.description('')),
            message: v.pipe(v.string(), v.description('')),
            name: v.pipe(v.string(), v.description('')),
            priority: v.pipe(v.string(), v.description('')),
            rank: v.pipe(v.string(), v.description('')),
            seq: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            stamp: v.pipe(v.string(), v.description('')),
          }),
        ),
        v.description('Audit log'),
      ),
      clog: v.pipe(v.array(v.string()), v.description('')),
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
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiLabels = os
  .route({
    method: 'GET',
    path: '/api/loki/labels',
    tags: ['Loki'],
    description:
      '\n        List known label names within a time span.\n\n        Accepts Loki query params: start, end, since, query.\n        ',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiQuery = os
  .route({
    method: 'GET',
    path: '/api/loki/query',
    tags: ['Loki'],
    description:
      '\n        Instant query against Loki.\n\n        Evaluates a LogQL query at a single point in time. Intended for metric\n        queries such as rate() or count_over_time(). Accepts Loki query params:\n        query, limit, time, direction.\n        ',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiQueryRange = os
  .route({
    method: 'GET',
    path: '/api/loki/query_range',
    tags: ['Loki'],
    description:
      '\n        Range query against Loki.\n\n        Queries logs or metrics over a time range. Accepts Loki query params:\n        query, limit, start, end, since, step, interval, direction.\n        ',
  })
  .output(v.object({}))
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
    v.array(
      v.partial(
        v.object({
          always_on: v.pipe(v.boolean(), v.description('Is it an always on module?')),
          enabled: v.pipe(v.boolean(), v.description('Is Module Enabled')),
          name: v.pipe(v.string(), v.description('Module Name')),
          options: v.pipe(
            v.object({
              Option_name: v.pipe(
                v.object({
                  default_value: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Default value for the option'),
                  ),
                  desc: v.pipe(v.string(), v.description('Description of the option')),
                  enum_allowed: v.pipe(v.array(v.string()), v.description('')),
                  flags: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('List of flags associated'),
                  ),
                  level: v.pipe(v.string(), v.description('Option level')),
                  long_desc: v.pipe(v.string(), v.description('Elaborated description')),
                  max: v.pipe(v.string(), v.description('Maximum value')),
                  min: v.pipe(v.string(), v.description('Minimum value')),
                  name: v.pipe(v.string(), v.description('Name of the option')),
                  see_also: v.pipe(v.array(v.string()), v.description('Related options')),
                  tags: v.pipe(
                    v.array(v.string()),
                    v.description('Tags associated with the option'),
                  ),
                  type: v.pipe(v.string(), v.description('Type of the option')),
                }),
                v.description('Options'),
              ),
            }),
            v.description('Module Options'),
          ),
        }),
      ),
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
  .input(v.object({ module_name: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ module_name: v.string(), config: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ module_name: v.string() }))
  .output(v.object({}))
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
    v.object({
      module_name: v.string(),
      force: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Force enablement when not all mgr daemons support the module'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMgrModuleModuleNameOptions = os
  .route({
    method: 'GET',
    path: '/api/mgr/module/{module_name}/options',
    tags: ['MgrModule'],
    description:
      '\n        Get the module options of the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :return: The module options as list of dicts.\n        :rtype: list\n        ',
  })
  .input(v.object({ module_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitor = os
  .route({ method: 'GET', path: '/api/monitor', tags: ['Monitor'], summary: 'Get Monitor Details' })
  .output(
    v.object({
      in_quorum: v.pipe(
        v.array(
          v.object({
            addr: v.pipe(v.string(), v.description('')),
            name: v.pipe(v.string(), v.description('')),
            priority: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            public_addr: v.pipe(v.string(), v.description('')),
            public_addrs: v.pipe(
              v.object({
                addrvec: v.pipe(
                  v.array(
                    v.object({
                      addr: v.pipe(v.string(), v.description('')),
                      nonce: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                      type: v.pipe(v.string(), v.description('')),
                    }),
                  ),
                  v.description(''),
                ),
              }),
              v.description(''),
            ),
            rank: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            stats: v.pipe(
              v.object({
                num_sessions: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
              }),
              v.description(''),
            ),
            weight: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          }),
        ),
        v.description(''),
      ),
      mon_status: v.pipe(
        v.object({
          election_epoch: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          extra_probe_peers: v.pipe(v.array(v.string()), v.description('')),
          feature_map: v.pipe(
            v.object({
              client: v.pipe(
                v.array(
                  v.object({
                    features: v.pipe(v.string(), v.description('')),
                    num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    release: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(''),
              ),
              mds: v.pipe(
                v.array(
                  v.object({
                    features: v.pipe(v.string(), v.description('')),
                    num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    release: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(''),
              ),
              mgr: v.pipe(
                v.array(
                  v.object({
                    features: v.pipe(v.string(), v.description('')),
                    num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    release: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(''),
              ),
              mon: v.pipe(
                v.array(
                  v.object({
                    features: v.pipe(v.string(), v.description('')),
                    num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    release: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(''),
              ),
            }),
            v.description(''),
          ),
          features: v.pipe(
            v.object({
              quorum_con: v.pipe(v.string(), v.description('')),
              quorum_mon: v.pipe(v.array(v.string()), v.description('')),
              required_con: v.pipe(v.string(), v.description('')),
              required_mon: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
            }),
            v.description(''),
          ),
          monmap: v.pipe(
            v.object({
              created: v.pipe(v.string(), v.description('')),
              epoch: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              features: v.pipe(
                v.object({
                  optional: v.pipe(v.array(v.string()), v.description('')),
                  persistent: v.pipe(v.array(v.string()), v.description('')),
                }),
                v.description(''),
              ),
              fsid: v.pipe(v.string(), v.description('')),
              min_mon_release: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              min_mon_release_name: v.pipe(v.string(), v.description('')),
              modified: v.pipe(v.string(), v.description('')),
              mons: v.pipe(
                v.array(
                  v.object({
                    addr: v.pipe(v.string(), v.description('')),
                    name: v.pipe(v.string(), v.description('')),
                    priority: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    public_addr: v.pipe(v.string(), v.description('')),
                    public_addrs: v.pipe(
                      v.object({
                        addrvec: v.pipe(
                          v.array(
                            v.object({
                              addr: v.pipe(v.string(), v.description('')),
                              nonce: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                              type: v.pipe(v.string(), v.description('')),
                            }),
                          ),
                          v.description(''),
                        ),
                      }),
                      v.description(''),
                    ),
                    rank: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    stats: v.pipe(
                      v.object({
                        num_sessions: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(''),
                        ),
                      }),
                      v.description(''),
                    ),
                    weight: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  }),
                ),
                v.description(''),
              ),
            }),
            v.description(''),
          ),
          name: v.pipe(v.string(), v.description('')),
          outside_quorum: v.pipe(v.array(v.string()), v.description('')),
          quorum: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
          quorum_age: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          rank: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          state: v.pipe(v.string(), v.description('')),
          sync_provider: v.pipe(v.array(v.string()), v.description('')),
        }),
        v.description(''),
      ),
      out_quorum: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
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
  .input(v.object({ expires: v.string(), message: v.string(), severity: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMotdClear = os
  .route({
    method: 'DELETE',
    path: '/api/motd/clear',
    tags: ['Motd'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .output(v.object({}))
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
    v.object({
      cluster_alias: v.string(),
      hub_url: v.optional(v.string()),
      password: v.optional(v.string()),
      ssl_certificate: v.optional(v.string()),
      ssl_verify: v.optional(v.boolean(), false),
      ttl: v.optional(v.string()),
      url: v.string(),
      username: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterCheckTokenStatus = os
  .route({ method: 'GET', path: '/api/multi-cluster/check_token_status', tags: ['Multi-cluster'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMultiClusterDeleteClusterClusterNameClusterUser = os
  .route({
    method: 'DELETE',
    path: '/api/multi-cluster/delete_cluster/{cluster_name}/{cluster_user}',
    tags: ['Multi-cluster'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ cluster_name: v.string(), cluster_user: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterEditCluster = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/edit_cluster',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      cluster_alias: v.string(),
      name: v.string(),
      ssl_certificate: v.optional(v.string()),
      url: v.string(),
      username: v.string(),
      verify: v.optional(v.boolean(), false),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterGetConfig = os
  .route({ method: 'GET', path: '/api/multi-cluster/get_config', tags: ['Multi-cluster'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterGetPrometheusApiUrl = os
  .route({
    method: 'GET',
    path: '/api/multi-cluster/get_prometheus_api_url',
    tags: ['Multi-cluster'],
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterReconnectCluster = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/reconnect_cluster',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      cluster_token: v.optional(v.string()),
      password: v.optional(v.string()),
      ssl_certificate: v.optional(v.string()),
      ssl_verify: v.optional(v.boolean(), false),
      ttl: v.optional(v.string()),
      url: v.string(),
      username: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterSecurityConfig = os
  .route({ method: 'GET', path: '/api/multi-cluster/security_config', tags: ['Multi-cluster'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterSetConfig = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/set_config',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ config: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaCluster = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/cluster',
    tags: ['NFS-Ganesha'],
    summary: 'List NFS-Ganesha clusters',
  })
  .input(
    v.object({
      info: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          backend: v.pipe(
            v.array(
              v.object({
                hostname: v.pipe(v.string(), v.description('Backend hostname')),
                ip: v.pipe(v.string(), v.description('Backend IP address')),
                port: v.optional(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('Backend port')),
                ),
                status: v.optional(v.pipe(v.string(), v.description('Backend daemon status'))),
              }),
            ),
            v.description('List of NFS backend daemons'),
          ),
          deployment_type: v.pipe(
            v.string(),
            v.description('Deployment type (standalone, active-active, or active-passive)'),
          ),
          enable_nfsv3: v.pipe(
            v.boolean(),
            v.description('Whether NFSv3 is enabled for the cluster'),
          ),
          enable_rdma: v.pipe(
            v.boolean(),
            v.description('Whether RDMA transport is enabled for the cluster'),
          ),
          error: v.pipe(
            v.string(),
            v.description('Error encountered while fetching the cluster info'),
          ),
          ingress_mode: v.pipe(v.string(), v.description('Ingress mode')),
          monitor_port: v.pipe(v.pipe(v.number(), v.integer()), v.description('Monitor port')),
          name: v.pipe(v.string(), v.description('Cluster identifier')),
          placement: v.pipe(
            v.partial(
              v.object({
                count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of daemons')),
                hosts: v.pipe(v.array(v.string()), v.description('List of hosts')),
                label: v.pipe(v.string(), v.description('Host label')),
              }),
            ),
            v.description('Orchestrator placement specification'),
          ),
          port: v.pipe(v.pipe(v.number(), v.integer()), v.description('Ingress port')),
          virtual_ip: v.pipe(v.string(), v.description('Virtual IP address')),
        }),
      ),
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
    v.object({
      bind_addrs: v.optional(
        v.pipe(v.array(v.object({})), v.description('Host to IP bind address mappings')),
      ),
      cluster_id: v.pipe(v.string(), v.description('Cluster identifier')),
      enable_nfsv3: v.optional(v.pipe(v.boolean(), v.description('Enable NFSv3 protocol'))),
      enable_rdma: v.optional(v.pipe(v.boolean(), v.description('Enable NFS over RDMA'))),
      ingress: v.optional(v.pipe(v.boolean(), v.description('Enable ingress'))),
      ingress_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
          ),
        ),
      ),
      ingress_placement: v.optional(v.pipe(v.string(), v.description('Ingress placement spec'))),
      monitoring_addrs: v.optional(
        v.pipe(v.array(v.object({})), v.description('Host to IP monitoring address mappings')),
      ),
      monitoring_port: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Monitoring port')),
      ),
      networks: v.optional(v.pipe(v.array(v.string()), v.description('Public networks'))),
      placement: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
          ),
        ),
      ),
      port: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Port to use'))),
      rdma_port: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('RDMA port'))),
      virtual_ip: v.optional(v.pipe(v.string(), v.description('Virtual IP for ingress'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaClusterClusterId = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/cluster/{cluster_id}',
    tags: ['NFS-Ganesha'],
    summary: 'Get a single NFS-Ganesha cluster',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(
    v.object({
      backend: v.pipe(
        v.array(
          v.object({
            hostname: v.pipe(v.string(), v.description('Backend hostname')),
            ip: v.pipe(v.string(), v.description('Backend IP address')),
            port: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.description('Backend port')),
            ),
            status: v.optional(v.pipe(v.string(), v.description('Backend daemon status'))),
          }),
        ),
        v.description('List of NFS backend daemons'),
      ),
      deployment_type: v.optional(
        v.pipe(
          v.string(),
          v.description('Deployment type (standalone, active-active, or active-passive)'),
        ),
      ),
      enable_nfsv3: v.optional(
        v.pipe(v.boolean(), v.description('Whether NFSv3 is enabled for the cluster')),
      ),
      enable_rdma: v.optional(
        v.pipe(v.boolean(), v.description('Whether RDMA transport is enabled for the cluster')),
      ),
      error: v.optional(
        v.pipe(v.string(), v.description('Error encountered while fetching the cluster info')),
      ),
      ingress_mode: v.optional(v.pipe(v.string(), v.description('Ingress mode'))),
      monitor_port: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Monitor port')),
      ),
      name: v.pipe(v.string(), v.description('Cluster identifier')),
      placement: v.pipe(
        v.partial(
          v.object({
            count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of daemons')),
            hosts: v.pipe(v.array(v.string()), v.description('List of hosts')),
            label: v.pipe(v.string(), v.description('Host label')),
          }),
        ),
        v.description('Orchestrator placement specification'),
      ),
      port: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Ingress port'))),
      virtual_ip: v.optional(v.pipe(v.string(), v.description('Virtual IP address'))),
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
  .input(v.object({ cluster_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaExport = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/export',
    tags: ['NFS-Ganesha'],
    summary: 'List all or cluster specific NFS-Ganesha exports',
  })
  .input(
    v.object({
      cluster_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          access_type: v.pipe(v.string(), v.description('Export access type')),
          clients: v.pipe(
            v.array(
              v.object({
                access_type: v.pipe(v.string(), v.description('Client access type')),
                addresses: v.pipe(v.array(v.string()), v.description('list of IP addresses')),
                squash: v.pipe(v.string(), v.description('Client squash policy')),
              }),
            ),
            v.description('List of client configurations'),
          ),
          cluster_id: v.pipe(v.string(), v.description('Cluster identifier')),
          export_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Export ID')),
          fsal: v.pipe(
            v.object({
              fs_name: v.optional(v.pipe(v.string(), v.description('CephFS filesystem name'))),
              name: v.pipe(v.string(), v.description('name of FSAL')),
              sec_label_xattr: v.optional(
                v.pipe(v.string(), v.description('Name of xattr for security label')),
              ),
              user_id: v.optional(v.pipe(v.string(), v.description('User id'))),
            }),
            v.description('FSAL configuration'),
          ),
          path: v.pipe(v.string(), v.description('Export path')),
          protocols: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('List of protocol types'),
          ),
          pseudo: v.pipe(v.string(), v.description('Pseudo FS path')),
          security_label: v.pipe(v.string(), v.description('Security label')),
          squash: v.pipe(v.string(), v.description('Export squash policy')),
          transports: v.pipe(v.array(v.string()), v.description('List of transport types')),
        }),
      ),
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
    v.object({
      access_type: v.pipe(v.string(), v.description('Export access type')),
      clients: v.pipe(
        v.array(
          v.object({
            access_type: v.pipe(v.string(), v.description('Client access type')),
            addresses: v.pipe(v.array(v.string()), v.description('list of IP addresses')),
            squash: v.pipe(v.string(), v.description('Client squash policy')),
          }),
        ),
        v.description('List of client configurations'),
      ),
      cluster_id: v.pipe(v.string(), v.description('Cluster identifier')),
      fsal: v.pipe(
        v.object({
          fs_name: v.optional(v.pipe(v.string(), v.description('CephFS filesystem name'))),
          name: v.pipe(v.string(), v.description('name of FSAL')),
          sec_label_xattr: v.optional(
            v.pipe(v.string(), v.description('Name of xattr for security label')),
          ),
        }),
        v.description('FSAL configuration'),
      ),
      path: v.pipe(v.string(), v.description('Export path')),
      protocols: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of protocol types'),
      ),
      pseudo: v.pipe(v.string(), v.description('Pseudo FS path')),
      security_label: v.pipe(v.string(), v.description('Security label')),
      squash: v.pipe(v.string(), v.description('Export squash policy')),
      transports: v.pipe(v.array(v.string()), v.description('List of transport types')),
    }),
  )
  .output(
    v.object({
      access_type: v.pipe(v.string(), v.description('Export access type')),
      clients: v.pipe(
        v.array(
          v.object({
            access_type: v.pipe(v.string(), v.description('Client access type')),
            addresses: v.pipe(v.array(v.string()), v.description('list of IP addresses')),
            squash: v.pipe(v.string(), v.description('Client squash policy')),
          }),
        ),
        v.description('List of client configurations'),
      ),
      cluster_id: v.pipe(v.string(), v.description('Cluster identifier')),
      export_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Export ID')),
      fsal: v.pipe(
        v.object({
          fs_name: v.optional(v.pipe(v.string(), v.description('CephFS filesystem name'))),
          name: v.pipe(v.string(), v.description('name of FSAL')),
          sec_label_xattr: v.optional(
            v.pipe(v.string(), v.description('Name of xattr for security label')),
          ),
          user_id: v.optional(v.pipe(v.string(), v.description('User id'))),
        }),
        v.description('FSAL configuration'),
      ),
      path: v.pipe(v.string(), v.description('Export path')),
      protocols: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of protocol types'),
      ),
      pseudo: v.pipe(v.string(), v.description('Pseudo FS path')),
      security_label: v.pipe(v.string(), v.description('Security label')),
      squash: v.pipe(v.string(), v.description('Export squash policy')),
      transports: v.pipe(v.array(v.string()), v.description('List of transport types')),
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
  .input(v.object({ cluster_id: v.string(), export_id: v.string() }))
  .output(
    v.object({
      access_type: v.pipe(v.string(), v.description('Export access type')),
      clients: v.pipe(
        v.array(
          v.object({
            access_type: v.pipe(v.string(), v.description('Client access type')),
            addresses: v.pipe(v.array(v.string()), v.description('list of IP addresses')),
            squash: v.pipe(v.string(), v.description('Client squash policy')),
          }),
        ),
        v.description('List of client configurations'),
      ),
      cluster_id: v.pipe(v.string(), v.description('Cluster identifier')),
      export_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Export ID')),
      fsal: v.pipe(
        v.object({
          fs_name: v.optional(v.pipe(v.string(), v.description('CephFS filesystem name'))),
          name: v.pipe(v.string(), v.description('name of FSAL')),
          sec_label_xattr: v.optional(
            v.pipe(v.string(), v.description('Name of xattr for security label')),
          ),
          user_id: v.optional(v.pipe(v.string(), v.description('User id'))),
        }),
        v.description('FSAL configuration'),
      ),
      path: v.pipe(v.string(), v.description('Export path')),
      protocols: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of protocol types'),
      ),
      pseudo: v.pipe(v.string(), v.description('Pseudo FS path')),
      security_label: v.pipe(v.string(), v.description('Security label')),
      squash: v.pipe(v.string(), v.description('Export squash policy')),
      transports: v.pipe(v.array(v.string()), v.description('List of transport types')),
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
    v.object({
      cluster_id: v.string(),
      export_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      access_type: v.pipe(v.string(), v.description('Export access type')),
      clients: v.pipe(
        v.array(
          v.object({
            access_type: v.pipe(v.string(), v.description('Client access type')),
            addresses: v.pipe(v.array(v.string()), v.description('list of IP addresses')),
            squash: v.pipe(v.string(), v.description('Client squash policy')),
          }),
        ),
        v.description('List of client configurations'),
      ),
      fsal: v.pipe(
        v.object({
          fs_name: v.optional(v.pipe(v.string(), v.description('CephFS filesystem name'))),
          name: v.pipe(v.string(), v.description('name of FSAL')),
          sec_label_xattr: v.optional(
            v.pipe(v.string(), v.description('Name of xattr for security label')),
          ),
        }),
        v.description('FSAL configuration'),
      ),
      path: v.pipe(v.string(), v.description('Export path')),
      protocols: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of protocol types'),
      ),
      pseudo: v.pipe(v.string(), v.description('Pseudo FS path')),
      security_label: v.pipe(v.string(), v.description('Security label')),
      squash: v.pipe(v.string(), v.description('Export squash policy')),
      transports: v.pipe(v.array(v.string()), v.description('List of transport types')),
    }),
  )
  .output(
    v.object({
      access_type: v.pipe(v.string(), v.description('Export access type')),
      clients: v.pipe(
        v.array(
          v.object({
            access_type: v.pipe(v.string(), v.description('Client access type')),
            addresses: v.pipe(v.array(v.string()), v.description('list of IP addresses')),
            squash: v.pipe(v.string(), v.description('Client squash policy')),
          }),
        ),
        v.description('List of client configurations'),
      ),
      cluster_id: v.pipe(v.string(), v.description('Cluster identifier')),
      export_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Export ID')),
      fsal: v.pipe(
        v.object({
          fs_name: v.optional(v.pipe(v.string(), v.description('CephFS filesystem name'))),
          name: v.pipe(v.string(), v.description('name of FSAL')),
          sec_label_xattr: v.optional(
            v.pipe(v.string(), v.description('Name of xattr for security label')),
          ),
          user_id: v.optional(v.pipe(v.string(), v.description('User id'))),
        }),
        v.description('FSAL configuration'),
      ),
      path: v.pipe(v.string(), v.description('Export path')),
      protocols: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of protocol types'),
      ),
      pseudo: v.pipe(v.string(), v.description('Pseudo FS path')),
      security_label: v.pipe(v.string(), v.description('Security label')),
      squash: v.pipe(v.string(), v.description('Export squash policy')),
      transports: v.pipe(v.array(v.string()), v.description('List of transport types')),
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
    v.object({
      cluster_id: v.string(),
      export_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGateway = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get information about the NVMeoF gateway',
  })
  .input(
    v.object({
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayGroup = os
  .route({ method: 'GET', path: '/api/nvmeof/gateway/group', tags: ['NVMe-oF Gateway'] })
  .output(v.object({}))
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
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Enable IO statistics collection')),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayListenerInfoNqn = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/listener_info/{nqn}',
    tags: ['NVMe-oF Gateway'],
    summary: "Get NVMeoF gateway's listeners info",
  })
  .input(
    v.object({
      nqn: v.string(),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayLogLevel = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/log_level',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF gateway log level information',
  })
  .input(
    v.object({
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      log_level: v.pipe(v.string(), v.description('Log level')),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      nqn: v.pipe(v.optional(v.string(), ''), v.description('NVMeoF subsystem NQN')),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/stats',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF statistics for the gateway',
  })
  .input(
    v.object({
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayThreadStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/thread_stats',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF thread statistics for the gateway',
  })
  .input(
    v.object({
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayVersion = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/version',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get the version of the NVMeoF gateway',
  })
  .input(
    v.object({
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSpdkLogLevel = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/spdk/log_level',
    tags: ['NVMe-oF SPDK'],
    summary: 'Get NVMeoF gateway spdk log levels',
  })
  .input(
    v.object({
      all_log_flags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.partial(
      v.object({
        extra_log_flags: v.pipe(v.array(v.string()), v.description('Extra log flags')),
        gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
        log_level: v.pipe(v.string(), v.description('SPDK log level')),
        print_level: v.pipe(v.string(), v.description('SPDK print level')),
        server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
        traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
      }),
    ),
  )
  .output(v.object({}))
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
    v.partial(
      v.object({
        extra_log_flags: v.pipe(v.array(v.string()), v.description('Extra log flags')),
        gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
        server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
        traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
      }),
    ),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystem = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem',
    tags: ['NVMe-oF Subsystem'],
    summary: 'List all NVMeoF subsystems',
  })
  .input(
    v.object({
      nqn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      serial_number: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      dhchap_key: v.optional(v.pipe(v.string(), v.description('Subsystem DH-HMAC-CHAP key'))),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      max_namespaces: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum number of namespaces')),
      ),
      model_name: v.optional(v.pipe(v.string(), v.description('Subsystem model name'))),
      network_mask: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Network mask to automatically create listeners'),
        ),
      ),
      no_group_append: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Do not append gateway group name to the NQN'),
      ),
      nqn: v.pipe(v.string(), v.description('NVMeoF subsystem NQN')),
      port: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Port to use for the created listeners'),
        ),
      ),
      secure_listeners: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Make all the auto-listeners for this subsystem secure'),
      ),
      serial_number: v.optional(v.pipe(v.string(), v.description('Subsystem serial number'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
      use_group_config_network_masks: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqn = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}',
    tags: ['NVMe-oF Subsystem'],
    summary: 'Get information from a specific NVMeoF subsystem',
  })
  .input(
    v.object({
      nqn: v.string(),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      dhchap_key: v.pipe(v.string(), v.description('Subsystem DH-HMAC-CHAP key')),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnConnection = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/connection',
    tags: ['NVMe-oF Subsystem Connection'],
    summary: 'List all NVMeoF Subsystem Connections',
  })
  .input(
    v.object({
      nqn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnHost = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/host',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'List all allowed hosts for an NVMeoF subsystem',
  })
  .input(
    v.object({
      nqn: v.string(),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      dhchap_controller_key: v.optional(v.string()),
      dhchap_key: v.optional(v.string()),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      host_nqn: v.pipe(v.string(), v.description('NVMeoF host NQN. Use "*" to allow any host.')),
      psk: v.optional(v.string()),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      host_nqn: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      keep_connections: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      host_nqn: v.string(),
      dhchap_controller_key: v.pipe(v.string(), v.description('Host DH-HMAC-CHAP controller key')),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      host_nqn: v.string(),
      dhchap_key: v.pipe(v.string(), v.description('Host DH-HMAC-CHAP key')),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      host_nqn: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      host_nqn: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnListener = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/listener',
    tags: ['NVMe-oF Subsystem Listener'],
    summary: 'List all NVMeoF listeners',
  })
  .input(
    v.object({
      nqn: v.string(),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      adrfam: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('NVMeoF address family (0 - IPv4, 1 - IPv6)'),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow contradiction in security with existing listeners'),
        ),
      ),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      host_name: v.pipe(v.string(), v.description('NVMeoF hostname')),
      secure: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Use a secure channel')),
      ),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.pipe(v.string(), v.description('NVMeoF transport address')),
      trsvcid: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('NVMeoF transport service port')),
      ),
      verify_host_name: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description("Fail if the host name doesn't match the gateway's host name"),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      host_name: v.string(),
      traddr: v.string(),
      trsvcid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      adrfam: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespace = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List all NVMeoF namespaces in a subsystem',
  })
  .input(
    v.object({
      nqn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
      ),
      nsid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      uuid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      block_size: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 512),
          v.description('NVMeoF namespace block size'),
        ),
      ),
      create_image: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Create RBD image')),
      ),
      disable_auto_resize: v.optional(
        v.pipe(v.optional(v.string(), 'false'), v.description('Disable auto resize')),
      ),
      encryption_algorithm: v.optional(
        v.pipe(v.string(), v.description('Algorithm to use for encryption')),
      ),
      encryption_format: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Encryption format(s) to use, LUKS1 or LUKS2, separated by commas'),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Force create namespace even it image is used by other namespace'),
        ),
      ),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      key_id: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Key ID(s) to use for encryption pass phrases, separated by commas'),
        ),
      ),
      load_balancing_group: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Load balancing group')),
      ),
      location: v.optional(v.pipe(v.string(), v.description('Gateway location for namespace'))),
      no_auto_visible: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Namespace will be visible only for the allowed hosts'),
        ),
      ),
      nsid: v.optional(v.pipe(v.string(), v.description('Namespace ID'))),
      rados_namespace: v.optional(v.pipe(v.string(), v.description('RADOS namespace name'))),
      rbd_data_pool: v.optional(v.pipe(v.string(), v.description('RBD data pool name'))),
      rbd_image_name: v.pipe(v.string(), v.description('RBD image name')),
      rbd_image_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('RBD image size')),
      ),
      rbd_pool: v.optional(v.pipe(v.optional(v.string(), 'rbd'), v.description('RBD pool name'))),
      read_only: v.optional(
        v.pipe(v.optional(v.string(), 'false'), v.description('Read only namespace')),
      ),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Deprecated. Use `rbd_image_size` instead'),
        ),
      ),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
      trash_image: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Trash the RBD image when namespace is removed'),
        ),
      ),
      uuid: v.optional(v.pipe(v.string(), v.description('UUID'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceListHosts = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/list_hosts',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List all NVMeoF namespaces with their allowed hosts',
  })
  .input(
    v.object({
      nqn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
      ),
      nsid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      uuid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceListLocations = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/list_locations',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List namespace distribution per site locations',
  })
  .input(
    v.object({
      nqn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
      ),
      nsid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      uuid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceNsid = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Get info from specified NVMeoF namespace',
  })
  .input(
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      force: v.optional(v.string()),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      load_balancing_group: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Load balancing group')),
      ),
      location: v.optional(v.pipe(v.string(), v.description('Namespace location'))),
      r_mbytes_per_second: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read MB/s')),
      ),
      rbd_image_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('RBD image size')),
      ),
      rw_ios_per_second: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read/Write IOPS')),
      ),
      rw_mbytes_per_second: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read/Write MB/s')),
      ),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
      trash_image: v.optional(
        v.pipe(v.boolean(), v.description('Trash RBD image after removing namespace')),
      ),
      w_mbytes_per_second: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Write MB/s')),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      force: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow adding the host to the namespace even if the host has no access to the subsystem',
          ),
        ),
      ),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      host_nqn: v.pipe(v.string(), v.description('NVMeoF host NQN. Use "*" to allow any host.')),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      load_balancing_group: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Load balancing group')),
      ),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      location: v.pipe(v.string(), v.description('Gateway location for namespace')),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      auto_visible: v.pipe(v.boolean(), v.description('True if visible to all hosts')),
      force: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('True if visible to all hosts')),
      ),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      host_nqn: v.pipe(v.string(), v.description('NVMeoF host NQN. Use "*" to allow any host.')),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceNsidIoStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/io_stats',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Get IO stats from specified NVMeoF namespace',
  })
  .input(
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      server_address: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      traddr: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      rbd_image_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('RBD image size')),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      auto_resize_enabled: v.pipe(
        v.boolean(),
        v.description('Enable or disable auto resize of namespace when RBD image is resized'),
      ),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      force: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Set QOS limits even if they were changed by RBD'),
        ),
      ),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      r_mbytes_per_second: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read MB/s')),
      ),
      rw_ios_per_second: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read/Write IOPS')),
      ),
      rw_mbytes_per_second: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read/Write MB/s')),
      ),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
      w_mbytes_per_second: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Write MB/s')),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      rbd_trash_image_on_delete: v.pipe(v.boolean(), v.description('True if active')),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      nsid: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      nqn: v.string(),
      gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
      server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
      traddr: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)'))),
      use_group_config_network_masks: v.pipe(
        v.boolean(),
        v.description('Enable or disable the group config network mask'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsd = os
  .route({ method: 'GET', path: '/api/osd', tags: ['OSD'] })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOsd = os
  .route({
    method: 'POST',
    path: '/api/osd',
    tags: ['OSD'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ data: v.string(), method: v.string(), tracking_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdFlags = os
  .route({ method: 'GET', path: '/api/osd/flags', tags: ['OSD'], summary: 'Display OSD Flags' })
  .output(v.object({ list_of_flags: v.pipe(v.array(v.string()), v.description('')) }))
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
    v.object({
      flags: v.pipe(
        v.array(v.string()),
        v.description(
          'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
        ),
      ),
    }),
  )
  .output(v.object({ list_of_flags: v.pipe(v.array(v.string()), v.description('')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdFlagsIndividual = os
  .route({
    method: 'GET',
    path: '/api/osd/flags/individual',
    tags: ['OSD'],
    summary: 'Displays individual OSD flags',
  })
  .output(
    v.object({
      flags: v.pipe(v.array(v.string()), v.description('List of active flags')),
      osd: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSD ID')),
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
    v.object({
      flags: v.pipe(
        v.partial(
          v.object({
            nodown: v.pipe(v.boolean(), v.description('Sets/unsets `nodown`')),
            noin: v.pipe(v.boolean(), v.description('Sets/unsets `noin`')),
            noout: v.pipe(v.boolean(), v.description('Sets/unsets `noout`')),
            noup: v.pipe(v.boolean(), v.description('Sets/unsets `noup`')),
          }),
        ),
        v.description(
          'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
        ),
      ),
      ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of OSD ids the flags should be applied to.'),
      ),
    }),
  )
  .output(
    v.object({
      added: v.pipe(v.array(v.string()), v.description('List of added flags')),
      ids: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('List of updated OSDs')),
      removed: v.pipe(v.array(v.string()), v.description('List of removed flags')),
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
  .input(v.object({ svc_ids: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSafeToDestroy = os
  .route({
    method: 'GET',
    path: '/api/osd/safe_to_destroy',
    tags: ['OSD'],
    summary: 'Check If OSD is Safe to Destroy',
    description: '\n        :type ids: int|[int]\n        ',
  })
  .input(v.object({ ids: v.string() }))
  .output(
    v.object({
      active: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
      is_safe_to_destroy: v.pipe(v.boolean(), v.description('Is OSD safe to destroy?')),
      missing_stats: v.pipe(v.array(v.string()), v.description('')),
      safe_to_destroy: v.pipe(v.array(v.string()), v.description('Is OSD safe to destroy?')),
      stored_pgs: v.pipe(v.array(v.string()), v.description('Stored Pool groups in Osd')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSettings = os
  .route({ method: 'GET', path: '/api/osd/settings', tags: ['OSD'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcId = os
  .route({
    method: 'GET',
    path: '/api/osd/{svc_id}',
    tags: ['OSD'],
    description:
      '\n        Returns collected data about an OSD.\n\n        :return: Returns the requested data.\n        ',
  })
  .input(v.object({ svc_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOsdSvcId = os
  .route({
    method: 'PUT',
    path: '/api/osd/{svc_id}',
    tags: ['OSD'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ svc_id: v.string(), device_class: v.string() }))
  .output(v.object({}))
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
    v.object({
      svc_id: v.string(),
      preserve_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ svc_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdDevices = os
  .route({ method: 'GET', path: '/api/osd/{svc_id}/devices', tags: ['OSD'] })
  .input(v.object({ svc_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdHistogram = os
  .route({
    method: 'GET',
    path: '/api/osd/{svc_id}/histogram',
    tags: ['OSD'],
    description: '\n        :return: Returns the histogram data.\n        ',
  })
  .input(v.object({ svc_id: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ svc_id: v.string(), action: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ svc_id: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ svc_id: v.string(), weight: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOsdSvcIdScrub = os
  .route({
    method: 'POST',
    path: '/api/osd/{svc_id}/scrub',
    tags: ['OSD'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    v.object({
      svc_id: v.string(),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdSmart = os
  .route({ method: 'GET', path: '/api/osd/{svc_id}/smart', tags: ['OSD'] })
  .input(v.object({ svc_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCounters = os
  .route({
    method: 'GET',
    path: '/api/perf_counters',
    tags: ['PerfCounters'],
    summary: 'Display Perf Counters',
  })
  .output(
    v.object({
      'mon.a': v.pipe(
        v.object({
          '.cache_bytes': v.pipe(
            v.object({
              description: v.pipe(v.string(), v.description('')),
              nick: v.pipe(v.string(), v.description('')),
              priority: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              type: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              units: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              value: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
        }),
        v.description('Service ID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMdsServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mds/{service_id}', tags: ['MdsPerfCounter'] })
  .input(v.object({ service_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMgrServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mgr/{service_id}', tags: ['MgrPerfCounter'] })
  .input(v.object({ service_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMonServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mon/{service_id}', tags: ['MonPerfCounter'] })
  .input(v.object({ service_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersOsdServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/osd/{service_id}', tags: ['OsdPerfCounter'] })
  .input(v.object({ service_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersRbdMirrorServiceId = os
  .route({
    method: 'GET',
    path: '/api/perf_counters/rbd-mirror/{service_id}',
    tags: ['RgwMirrorPerfCounter'],
  })
  .input(v.object({ service_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersRgwServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/rgw/{service_id}', tags: ['RgwPerfCounter'] })
  .input(v.object({ service_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersTcmuRunnerServiceId = os
  .route({
    method: 'GET',
    path: '/api/perf_counters/tcmu-runner/{service_id}',
    tags: ['TcmuRunnerPerfCounter'],
  })
  .input(v.object({ service_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPool = os
  .route({ method: 'GET', path: '/api/pool', tags: ['Pool'], summary: 'Display Pool List' })
  .input(
    v.object({
      attrs: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          application_metadata: v.pipe(v.array(v.string()), v.description('')),
          auid: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          cache_min_evict_age: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          cache_min_flush_age: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          cache_mode: v.pipe(v.string(), v.description('')),
          cache_target_dirty_high_ratio_micro: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(''),
          ),
          cache_target_dirty_ratio_micro: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(''),
          ),
          cache_target_full_ratio_micro: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          create_time: v.pipe(v.string(), v.description('')),
          crush_rule: v.pipe(v.string(), v.description('')),
          erasure_code_profile: v.pipe(v.string(), v.description('')),
          expected_num_objects: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          fast_read: v.pipe(v.boolean(), v.description('')),
          flags: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          flags_names: v.pipe(v.string(), v.description('flags name')),
          grade_table: v.pipe(v.array(v.string()), v.description('')),
          hit_set_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          hit_set_grade_decay_rate: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          hit_set_params: v.pipe(
            v.object({ type: v.pipe(v.string(), v.description('')) }),
            v.description(''),
          ),
          hit_set_period: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          hit_set_search_last_n: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          last_change: v.pipe(v.string(), v.description('')),
          last_force_op_resend: v.pipe(v.string(), v.description('')),
          last_force_op_resend_preluminous: v.pipe(v.string(), v.description('')),
          last_force_op_resend_prenautilus: v.pipe(v.string(), v.description('')),
          last_pg_merge_meta: v.pipe(
            v.object({
              last_epoch_clean: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              last_epoch_started: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              ready_epoch: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              source_pgid: v.pipe(v.string(), v.description('')),
              source_version: v.pipe(v.string(), v.description('')),
              target_version: v.pipe(v.string(), v.description('')),
            }),
            v.description(''),
          ),
          min_read_recency_for_promote: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          min_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          min_write_recency_for_promote: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          object_hash: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          options: v.pipe(
            v.object({
              pg_num_max: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              pg_num_min: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
          pg_autoscale_mode: v.pipe(v.string(), v.description('')),
          pg_num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          pg_num_pending: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          pg_num_target: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          pg_placement_num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          pg_placement_num_target: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          pool: v.pipe(v.pipe(v.number(), v.integer()), v.description('pool id')),
          pool_name: v.pipe(v.string(), v.description('pool name')),
          pool_snaps: v.pipe(v.array(v.string()), v.description('')),
          quota_max_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          quota_max_objects: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          read_tier: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          removed_snaps: v.pipe(v.array(v.string()), v.description('')),
          size: v.pipe(v.pipe(v.number(), v.integer()), v.description('pool size')),
          snap_epoch: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          snap_mode: v.pipe(v.string(), v.description('')),
          snap_seq: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          stripe_width: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          target_max_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          target_max_objects: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          tier_of: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          tiers: v.pipe(v.array(v.string()), v.description('')),
          type: v.pipe(v.string(), v.description('type of pool')),
          use_gmt_hitset: v.pipe(v.boolean(), v.description('')),
          write_tier: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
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
  .input(v.object({ pool: v.optional(v.string(), 'rbd-mirror') }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPoolPoolName = os
  .route({ method: 'GET', path: '/api/pool/{pool_name}', tags: ['Pool'] })
  .input(
    v.object({
      pool_name: v.string(),
      attrs: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPoolPoolName = os
  .route({
    method: 'PUT',
    path: '/api/pool/{pool_name}',
    tags: ['Pool'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      pool_name: v.string(),
      application_metadata: v.optional(v.string()),
      configuration: v.optional(v.string()),
      flags: v.optional(v.string()),
      rbd_mirroring: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPoolPoolName = os
  .route({
    method: 'DELETE',
    path: '/api/pool/{pool_name}',
    tags: ['Pool'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ pool_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPoolPoolNameConfiguration = os
  .route({ method: 'GET', path: '/api/pool/{pool_name}/configuration', tags: ['Pool'] })
  .input(v.object({ pool_name: v.string() }))
  .output(v.object({}))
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
    v.object({
      pool_name: v.string(),
      autoscale_mode: v.optional(v.string()),
      bulk: v.optional(v.string()),
      crimson: v.optional(v.string()),
      enable_ec_optimizations: v.optional(v.string()),
      erasure_code_profile: v.optional(v.string()),
      expected_num_objects: v.optional(v.pipe(v.number(), v.integer())),
      force_pg_limit: v.optional(v.string()),
      pg_num: v.optional(v.pipe(v.number(), v.integer())),
      pg_num_max: v.optional(v.pipe(v.number(), v.integer())),
      pg_num_min: v.optional(v.pipe(v.number(), v.integer())),
      pgp_num: v.optional(v.pipe(v.number(), v.integer())),
      pool_type: v.optional(v.string()),
      rule: v.optional(v.string()),
      size: v.optional(v.pipe(v.number(), v.integer())),
      target_size_bytes: v.optional(v.pipe(v.number(), v.integer())),
      target_size_ratio: v.optional(v.pipe(v.number(), v.integer())),
      yes_i_really_mean_it: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheus = os
  .route({ method: 'GET', path: '/api/prometheus', tags: ['Prometheus'] })
  .input(
    v.object({
      cluster_filter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusAlertgroup = os
  .route({ method: 'GET', path: '/api/prometheus/alertgroup', tags: ['Prometheus'] })
  .input(
    v.object({
      cluster_filter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusData = os
  .route({ method: 'GET', path: '/api/prometheus/data', tags: ['Prometheus'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusNotifications = os
  .route({
    method: 'GET',
    path: '/api/prometheus/notifications',
    tags: ['PrometheusNotifications'],
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusPrometheusQueryData = os
  .route({ method: 'GET', path: '/api/prometheus/prometheus_query_data', tags: ['Prometheus'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPrometheusRemoveRemoteWrite = os
  .route({
    method: 'PUT',
    path: '/api/prometheus/remove_remote_write',
    tags: ['Prometheus'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ url: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusRules = os
  .route({ method: 'GET', path: '/api/prometheus/rules', tags: ['Prometheus'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPrometheusSetRemoteWrite = os
  .route({
    method: 'PUT',
    path: '/api/prometheus/set_remote_write',
    tags: ['Prometheus'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ remote_write_allowed_metrics: v.string(), remote_write_url: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPrometheusSilence = os
  .route({
    method: 'POST',
    path: '/api/prometheus/silence',
    tags: ['Prometheus'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPrometheusSilenceSId = os
  .route({
    method: 'DELETE',
    path: '/api/prometheus/silence/{s_id}',
    tags: ['Prometheus'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ s_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusSilences = os
  .route({ method: 'GET', path: '/api/prometheus/silences', tags: ['Prometheus'] })
  .output(v.object({}))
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
    v.object({
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      detailed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_name: v.pipe(v.string(), v.description('Account name')),
      daemon_name: v.optional(v.pipe(v.string(), v.description('Name of the daemon'))),
      email: v.optional(v.pipe(v.string(), v.description('Email'))),
      max_access_keys: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Max access keys')),
      ),
      max_buckets: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Max buckets')),
      ),
      max_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max groups'))),
      max_roles: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max roles'))),
      max_users: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max users'))),
      tenant: v.optional(v.pipe(v.string(), v.description('Tenant'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_name: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_id: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_id: v.string(),
      account_name: v.pipe(v.string(), v.description('Account name')),
      daemon_name: v.optional(v.pipe(v.string(), v.description('Name of the daemon'))),
      email: v.optional(v.pipe(v.string(), v.description('Email'))),
      max_access_keys: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Max access keys')),
      ),
      max_buckets: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Max buckets')),
      ),
      max_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max groups'))),
      max_roles: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max roles'))),
      max_users: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max users'))),
      tenant: v.optional(v.pipe(v.string(), v.description('Tenant'))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_id: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_id: v.string(),
      enabled: v.string(),
      max_objects: v.pipe(v.string(), v.description('Max objects')),
      max_size: v.pipe(v.string(), v.description('Max size')),
      quota_type: v.pipe(v.string(), v.description('Quota type')),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_id: v.string(),
      quota_status: v.pipe(v.string(), v.description('Quota status')),
      quota_type: v.pipe(v.string(), v.description('Quota type')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRoles = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles',
    tags: ['RGW'],
    summary: 'List RGW roles',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      role_assume_policy_doc: v.optional(v.optional(v.string(), '')),
      role_name: v.optional(v.optional(v.string(), '')),
      role_path: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(v.object({}))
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
    v.object({
      account_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      max_session_duration: v.string(),
      role_name: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRolesRoleName = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}',
    tags: ['RGW'],
    summary: 'Get RGW role',
  })
  .input(
    v.object({
      role_name: v.string(),
      account_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      role_name: v.string(),
      account_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ role_name: v.string(), account_id: v.string() }))
  .output(v.object({}))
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
    v.object({
      role_name: v.string(),
      account_id: v.string(),
      policy_doc: v.pipe(v.string(), v.description('Policy document JSON')),
      policy_name: v.pipe(v.string(), v.description('Policy name')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}/policy/{policy_name}',
    tags: ['RgwRolePolicy'],
    summary: 'Get RGW role policy document',
    description: '\n        Get policy document for the specified role policy.\n        ',
  })
  .input(v.object({ role_name: v.string(), policy_name: v.string(), account_id: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ role_name: v.string(), policy_name: v.string(), account_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucket = os
  .route({ method: 'GET', path: '/api/rgw/bucket', tags: ['RgwBucket'] })
  .input(
    v.object({
      stats: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      uid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      bucket: v.string(),
      bucket_policy: v.optional(v.string()),
      canned_acl: v.optional(v.string()),
      daemon_name: v.optional(v.string()),
      encryption_state: v.optional(v.string(), 'false'),
      encryption_type: v.optional(v.string()),
      key_id: v.optional(v.string()),
      lock_enabled: v.optional(v.string(), 'false'),
      lock_mode: v.optional(v.string()),
      lock_retention_period_days: v.optional(v.string()),
      lock_retention_period_years: v.optional(v.string()),
      placement_target: v.optional(v.string()),
      replication: v.optional(v.string(), 'false'),
      tags: v.optional(v.string()),
      uid: v.string(),
      zonegroup: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      bucket_name: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      owner: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketGetEncryption = os
  .route({ method: 'GET', path: '/api/rgw/bucket/getEncryption', tags: ['RgwBucket'] })
  .input(
    v.object({
      bucket_name: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      owner: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketGetEncryptionConfig = os
  .route({ method: 'GET', path: '/api/rgw/bucket/getEncryptionConfig', tags: ['RgwBucket'] })
  .input(
    v.object({
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      owner: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketLifecycle = os
  .route({ method: 'GET', path: '/api/rgw/bucket/lifecycle', tags: ['RgwBucket'] })
  .input(
    v.object({
      bucket_name: v.optional(v.string()),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      owner: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      tenant: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketLifecycle = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/lifecycle',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      bucket_name: v.optional(v.string(), ''),
      daemon_name: v.optional(v.string()),
      lifecycle: v.optional(v.string(), ''),
      owner: v.optional(v.string()),
      tenant: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketNotification = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/notification',
    tags: ['RgwBucket'],
    summary: 'Get the bucket notification',
  })
  .input(
    v.object({
      bucket_name: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      owner: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      bucket_name: v.string(),
      daemon_name: v.optional(v.string()),
      notification: v.optional(v.string(), ''),
      owner: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      bucket_name: v.string(),
      notification_id: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      owner: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/ratelimit',
    tags: ['RgwBucket'],
    summary: 'Get the bucket global rate limit',
  })
  .input(
    v.object({
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketSetEncryptionConfig = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/setEncryptionConfig',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.partial(
      v.object({
        config: v.string(),
        daemon_name: v.string(),
        encryption_type: v.string(),
        kms_provider: v.string(),
      }),
    ),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketBucket = os
  .route({ method: 'GET', path: '/api/rgw/bucket/{bucket}', tags: ['RgwBucket'] })
  .input(
    v.object({
      bucket: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketBucket = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/{bucket}',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      bucket: v.string(),
      bucket_id: v.string(),
      bucket_policy: v.optional(v.string()),
      canned_acl: v.optional(v.string()),
      daemon_name: v.optional(v.string()),
      encryption_state: v.optional(v.optional(v.string(), 'false')),
      encryption_type: v.optional(v.string()),
      key_id: v.optional(v.string()),
      lifecycle: v.optional(v.string()),
      lock_mode: v.optional(v.string()),
      lock_retention_period_days: v.optional(v.string()),
      lock_retention_period_years: v.optional(v.string()),
      mfa_delete: v.optional(v.string()),
      mfa_token_pin: v.optional(v.string()),
      mfa_token_serial: v.optional(v.string()),
      replication: v.optional(v.string()),
      tags: v.optional(v.string()),
      uid: v.optional(v.string()),
      versioning_state: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      bucket: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketUidRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/{uid}/ratelimit',
    tags: ['RgwBucket'],
    summary: 'Get the bucket rate limit',
  })
  .input(
    v.object({
      uid: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      daemon_name: v.optional(v.string()),
      enabled: v.string(),
      max_read_bytes: v.string(),
      max_read_ops: v.string(),
      max_write_bytes: v.string(),
      max_write_ops: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwDaemon = os
  .route({
    method: 'GET',
    path: '/api/rgw/daemon',
    tags: ['RgwDaemon'],
    summary: 'Display RGW Daemons',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          http_port: v.pipe(v.pipe(v.number(), v.integer()), v.description('HTTP Port')),
          id: v.pipe(v.string(), v.description('Daemon ID')),
          port: v.pipe(v.pipe(v.number(), v.integer()), v.description('Port')),
          server_hostname: v.pipe(v.string(), v.description('')),
          version: v.pipe(v.string(), v.description('Ceph Version')),
          zone_name: v.pipe(v.string(), v.description('Zone')),
          zonegroup_name: v.pipe(v.string(), v.description('Zone Group')),
        }),
      ),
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
    v.partial(
      v.object({
        daemon_name: v.string(),
        realm_name: v.string(),
        zone_name: v.string(),
        zonegroup_name: v.string(),
      }),
    ),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwDaemonSvcId = os
  .route({ method: 'GET', path: '/api/rgw/daemon/{svc_id}', tags: ['RgwDaemon'] })
  .input(v.object({ svc_id: v.string() }))
  .output(v.object({}))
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
    v.object({
      bucket_name: v.optional(v.string(), ''),
      daemon_name: v.optional(v.string(), ''),
      destination_zone: v.optional(v.string()),
      flow_id: v.string(),
      flow_type: v.string(),
      group_id: v.string(),
      source_zone: v.optional(v.string()),
      zones: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      flow_id: v.string(),
      flow_type: v.string(),
      group_id: v.string(),
      source_zone: v.optional(v.string()),
      destination_zone: v.optional(v.string()),
      zones: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      bucket_name: v.optional(v.string()),
      daemon_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      bucket_name: v.optional(v.string(), ''),
      daemon_name: v.optional(v.string(), ''),
      destination_bucket: v.optional(v.string(), ''),
      destination_zones: v.string(),
      group_id: v.string(),
      mode: v.optional(v.string(), ''),
      pipe_id: v.string(),
      source_bucket: v.optional(v.string(), ''),
      source_zones: v.string(),
      user: v.optional(v.string(), ''),
    }),
  )
  .output(v.object({}))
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
    v.object({
      group_id: v.string(),
      pipe_id: v.string(),
      source_zones: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      destination_zones: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      bucket_name: v.optional(v.string()),
      daemon_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncPolicy = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync-policy',
    tags: ['RgwMultisite'],
    summary: 'Get the sync policy',
  })
  .input(
    v.object({
      bucket_name: v.optional(v.string()),
      zonegroup_name: v.optional(v.string()),
      all_policy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      daemon_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      bucket_name: v.optional(v.string(), ''),
      daemon_name: v.optional(v.string(), ''),
      group_id: v.string(),
      status: v.string(),
    }),
  )
  .output(v.object({}))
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
    v.object({
      bucket_name: v.optional(v.string(), ''),
      daemon_name: v.optional(v.string(), ''),
      group_id: v.string(),
      status: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncPolicyGroupGroupId = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync-policy-group/{group_id}',
    tags: ['RgwMultisite'],
    summary: 'Get the sync policy group',
  })
  .input(
    v.object({
      group_id: v.string(),
      bucket_name: v.optional(v.string()),
      daemon_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      group_id: v.string(),
      bucket_name: v.optional(v.string()),
      daemon_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncStatus = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync_status',
    tags: ['RgwMultisite'],
    summary: 'Get the sync status',
  })
  .input(
    v.object({
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealm = os
  .route({ method: 'GET', path: '/api/rgw/realm', tags: ['RgwRealm'] })
  .input(
    v.object({
      replicable: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwRealm = os
  .route({
    method: 'POST',
    path: '/api/rgw/realm',
    tags: ['RgwRealm'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ default: v.string(), realm_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmGetAllRealmsInfo = os
  .route({ method: 'GET', path: '/api/rgw/realm/get_all_realms_info', tags: ['RgwRealm'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmGetRealmTokens = os
  .route({ method: 'GET', path: '/api/rgw/realm/get_realm_tokens', tags: ['RgwRealm'] })
  .output(v.object({}))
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
    v.object({
      placement_spec: v.optional(v.string()),
      port: v.string(),
      realm_token: v.string(),
      tier_type: v.optional(v.string()),
      zone_name: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmRealmName = os
  .route({ method: 'GET', path: '/api/rgw/realm/{realm_name}', tags: ['RgwRealm'] })
  .input(v.object({ realm_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwRealmRealmName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/realm/{realm_name}',
    tags: ['RgwRealm'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      realm_name: v.string(),
      default: v.optional(v.optional(v.string(), '')),
      new_realm_name: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwRealmRealmName = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/realm/{realm_name}',
    tags: ['RgwRealm'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ realm_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwSite = os
  .route({ method: 'GET', path: '/api/rgw/site', tags: ['RgwSite'] })
  .input(
    v.object({
      query: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwTopic = os
  .route({
    method: 'GET',
    path: '/api/rgw/topic',
    tags: ['RGW Topic Management'],
    summary: 'Get RGW Topic List',
  })
  .output(v.object({}))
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
    v.object({
      ack_level: v.optional(v.pipe(v.string(), v.description('Amqp ack level'))),
      amqp_exchange: v.optional(v.pipe(v.string(), v.description('Amqp exchange'))),
      ca_location: v.optional(v.pipe(v.string(), v.description('Ca location'))),
      cloud_events: v.pipe(v.optional(v.string(), 'false'), v.description('Cloud events')),
      daemon_name: v.optional(v.pipe(v.string(), v.description('Name of the daemon'))),
      kafka_brokers: v.optional(v.pipe(v.string(), v.description('Kafka brokers'))),
      max_retries: v.optional(v.pipe(v.string(), v.description('Max retries'))),
      mechanism: v.optional(v.pipe(v.string(), v.description('Mechanism'))),
      name: v.pipe(v.string(), v.description('Name of the topic')),
      opaque_data: v.optional(v.pipe(v.string(), v.description('OpaqueData'))),
      owner: v.optional(v.pipe(v.string(), v.description('Name of the owner'))),
      persistent: v.pipe(v.optional(v.boolean(), false), v.description('Persistent')),
      policy: v.optional(v.pipe(v.string(), v.description('Policy'))),
      push_endpoint: v.optional(v.pipe(v.string(), v.description('Push Endpoint'))),
      retry_sleep_duration: v.optional(v.pipe(v.string(), v.description('Retry sleep duration'))),
      time_to_live: v.optional(v.pipe(v.string(), v.description('Time to live'))),
      use_ssl: v.pipe(v.optional(v.boolean(), false), v.description('Use ssl')),
      verify_ssl: v.pipe(v.optional(v.boolean(), false), v.description('Verify ssl')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwTopicKey = os
  .route({
    method: 'GET',
    path: '/api/rgw/topic/{key}',
    tags: ['RGW Topic Management'],
    summary: 'Get RGW Topic',
  })
  .input(v.object({ key: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ key: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUser = os
  .route({ method: 'GET', path: '/api/rgw/user', tags: ['RgwUser'], summary: 'Display RGW Users' })
  .input(
    v.object({
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      detailed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.object({ list_of_users: v.pipe(v.array(v.string()), v.description('list of rgw users')) }),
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
    v.object({
      access_key: v.optional(v.string()),
      account_id: v.optional(v.pipe(v.number(), v.integer())),
      account_policies: v.optional(v.pipe(v.number(), v.integer())),
      account_root_user: v.optional(v.pipe(v.number(), v.integer())),
      daemon_name: v.optional(v.string()),
      display_name: v.string(),
      email: v.optional(v.string()),
      generate_key: v.optional(v.string()),
      max_buckets: v.optional(v.string()),
      secret_key: v.optional(v.string()),
      suspended: v.optional(v.string()),
      system: v.optional(v.string()),
      uid: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserGetEmails = os
  .route({ method: 'GET', path: '/api/rgw/user/get_emails', tags: ['RgwUser'] })
  .input(
    v.object({
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/user/ratelimit',
    tags: ['RgwUser'],
    summary: 'Get the user global rate limit',
  })
  .input(
    v.object({
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUid = os
  .route({ method: 'GET', path: '/api/rgw/user/{uid}', tags: ['RgwUser'] })
  .input(
    v.object({
      uid: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      account_id: v.optional(v.pipe(v.number(), v.integer())),
      account_policies: v.optional(v.pipe(v.number(), v.integer())),
      account_root_user: v.optional(v.pipe(v.number(), v.integer())),
      daemon_name: v.optional(v.string()),
      display_name: v.optional(v.string()),
      email: v.optional(v.string()),
      max_buckets: v.optional(v.string()),
      suspended: v.optional(v.string()),
      system: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      daemon_name: v.optional(v.string()),
      perm: v.string(),
      type: v.string(),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      type: v.string(),
      perm: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      access_key: v.optional(v.string()),
      daemon_name: v.optional(v.string()),
      generate_key: v.optional(v.optional(v.string(), 'true')),
      key_type: v.optional(v.optional(v.string(), 's3')),
      secret_key: v.optional(v.string()),
      subuser: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      key_type: v.optional(v.string()),
      subuser: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      access_key: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUidQuota = os
  .route({ method: 'GET', path: '/api/rgw/user/{uid}/quota', tags: ['RgwUser'] })
  .input(
    v.object({
      uid: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwUserUidQuota = os
  .route({
    method: 'PUT',
    path: '/api/rgw/user/{uid}/quota',
    tags: ['RgwUser'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      uid: v.string(),
      daemon_name: v.optional(v.string()),
      enabled: v.string(),
      max_objects: v.string(),
      max_size_kb: v.pipe(v.number(), v.integer()),
      quota_type: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUidRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/user/{uid}/ratelimit',
    tags: ['RgwUser'],
    summary: 'Get the user rate limit',
  })
  .input(
    v.object({
      uid: v.string(),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      daemon_name: v.optional(v.string()),
      enabled: v.optional(v.optional(v.boolean(), false)),
      max_read_bytes: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
      max_read_ops: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
      max_write_bytes: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
      max_write_ops: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      access: v.string(),
      access_key: v.optional(v.string()),
      daemon_name: v.optional(v.string()),
      generate_secret: v.optional(v.optional(v.string(), 'true')),
      key_type: v.optional(v.optional(v.string(), 's3')),
      secret_key: v.optional(v.string()),
      subuser: v.string(),
    }),
  )
  .output(v.object({}))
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
    v.object({
      uid: v.string(),
      subuser: v.string(),
      purge_keys: v.optional(v.string()),
      daemon_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZone = os
  .route({ method: 'GET', path: '/api/rgw/zone', tags: ['RgwZone'] })
  .output(v.object({}))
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
    v.object({
      access_key: v.optional(v.string()),
      default: v.optional(v.boolean(), false),
      master: v.optional(v.boolean(), false),
      secret_key: v.optional(v.string()),
      sync_from: v.optional(v.string(), ''),
      sync_from_all: v.optional(v.string(), ''),
      tier_type: v.optional(v.string(), ''),
      zone_endpoints: v.optional(v.string()),
      zone_name: v.string(),
      zonegroup_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneCreateSystemUser = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/create_system_user',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ userName: v.string(), zoneName: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetAllZonesInfo = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_all_zones_info', tags: ['RgwZone'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetPoolNames = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_pool_names', tags: ['RgwZone'] })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetUserList = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_user_list', tags: ['RgwZone'] })
  .input(
    v.object({
      zoneName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      realmName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      compression: v.optional(v.string(), ''),
      data_pool: v.string(),
      placement_target: v.string(),
      storage_class: v.string(),
      zone_name: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneStorageClass = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/storage-class',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      compression: v.optional(v.string(), ''),
      data_pool: v.string(),
      placement_target: v.string(),
      storage_class: v.string(),
      zone_name: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneZoneName = os
  .route({ method: 'GET', path: '/api/rgw/zone/{zone_name}', tags: ['RgwZone'] })
  .input(v.object({ zone_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneZoneName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/{zone_name}',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      zone_name: v.string(),
      access_key: v.optional(v.optional(v.string(), '')),
      compression: v.optional(v.optional(v.string(), '')),
      data_extra_pool: v.optional(v.optional(v.string(), '')),
      data_pool: v.optional(v.optional(v.string(), '')),
      data_pool_class: v.optional(v.optional(v.string(), '')),
      default: v.optional(v.optional(v.string(), '')),
      index_pool: v.optional(v.optional(v.string(), '')),
      master: v.optional(v.optional(v.string(), '')),
      new_zone_name: v.string(),
      placement_target: v.optional(v.optional(v.string(), '')),
      secret_key: v.optional(v.optional(v.string(), '')),
      storage_class: v.optional(v.optional(v.string(), '')),
      sync_from: v.optional(v.optional(v.string(), '')),
      sync_from_all: v.optional(v.optional(v.string(), '')),
      sync_from_rm: v.optional(v.optional(v.string(), '')),
      tier_type: v.optional(v.optional(v.string(), '')),
      zone_endpoints: v.optional(v.optional(v.string(), '')),
      zonegroup_name: v.string(),
    }),
  )
  .output(v.object({}))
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
    v.object({
      zone_name: v.string(),
      delete_pools: v.string(),
      pools: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      zonegroup_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      realm_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroup = os
  .route({ method: 'GET', path: '/api/rgw/zonegroup', tags: ['RgwZonegroup'] })
  .output(v.object({}))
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
    v.object({
      default: v.optional(v.string()),
      master: v.optional(v.string()),
      realm_name: v.string(),
      zonegroup_endpoints: v.optional(v.string()),
      zonegroup_name: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupGetAllZonegroupsInfo = os
  .route({
    method: 'GET',
    path: '/api/rgw/zonegroup/get_all_zonegroups_info',
    tags: ['RgwZonegroup'],
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId = os
  .route({
    method: 'GET',
    path: '/api/rgw/zonegroup/get_placement_target_by_placement_id/{placement_id}',
    tags: ['RgwZonegroup'],
  })
  .input(v.object({ placement_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwZonegroupStorageClass = os
  .route({
    method: 'POST',
    path: '/api/rgw/zonegroup/storage-class',
    tags: ['RgwZonegroup'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ placement_targets: v.optional(v.string()), zone_group: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZonegroupStorageClass = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zonegroup/storage-class',
    tags: ['RgwZonegroup'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ placement_targets: v.optional(v.string()), zone_group: v.string() }))
  .output(v.object({}))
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
    v.object({
      placement_id: v.string(),
      storage_class: v.string(),
      zone_name: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupZonegroupName = os
  .route({ method: 'GET', path: '/api/rgw/zonegroup/{zonegroup_name}', tags: ['RgwZonegroup'] })
  .input(v.object({ zonegroup_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZonegroupZonegroupName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zonegroup/{zonegroup_name}',
    tags: ['RgwZonegroup'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      zonegroup_name: v.string(),
      add_zones: v.optional(v.string()),
      default: v.optional(v.optional(v.string(), '')),
      master: v.optional(v.optional(v.string(), '')),
      new_zonegroup_name: v.string(),
      placement_targets: v.optional(v.string()),
      realm_name: v.string(),
      remove_zones: v.optional(v.string()),
      zonegroup_endpoints: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(v.object({}))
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
    v.object({
      zonegroup_name: v.string(),
      delete_pools: v.string(),
      pools: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      realm_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRole = os
  .route({ method: 'GET', path: '/api/role', tags: ['Role'], summary: 'Display Role list' })
  .output(
    v.array(
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Role Descriptions')),
          name: v.pipe(v.string(), v.description('Role Name')),
          scopes_permissions: v.pipe(
            v.object({ cephfs: v.pipe(v.array(v.string()), v.description('')) }),
            v.description(''),
          ),
          system: v.pipe(v.boolean(), v.description('')),
        }),
      ),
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
    v.partial(
      v.object({ description: v.string(), name: v.string(), scopes_permissions: v.string() }),
    ),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRoleName = os
  .route({ method: 'GET', path: '/api/role/{name}', tags: ['Role'] })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRoleName = os
  .route({
    method: 'PUT',
    path: '/api/role/{name}',
    tags: ['Role'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      name: v.string(),
      description: v.optional(v.string()),
      scopes_permissions: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRoleName = os
  .route({
    method: 'DELETE',
    path: '/api/role/{name}',
    tags: ['Role'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRoleNameClone = os
  .route({
    method: 'POST',
    path: '/api/role/{name}/clone',
    tags: ['Role'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ name: v.string(), new_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiService = os
  .route({ method: 'GET', path: '/api/service', tags: ['Service'] })
  .input(
    v.object({
      service_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ service_name: v.string(), service_spec: v.string() }))
  .output(v.object({}))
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
    v.object({
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      service_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      include_cephadm_signed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          cert_name: v.pipe(v.string(), v.description('Certificate name')),
          common_name: v.pipe(v.string(), v.description('Certificate common name (CN)')),
          days_to_expiration: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Days remaining until expiration'),
          ),
          expiry_date: v.pipe(v.string(), v.description('Certificate expiration date')),
          issuer: v.pipe(v.string(), v.description('Certificate issuer distinguished name')),
          scope: v.pipe(v.string(), v.description('Certificate scope (SERVICE, HOST, or GLOBAL)')),
          signed_by: v.pipe(v.string(), v.description('Certificate issuer (user or cephadm)')),
          status: v.pipe(
            v.string(),
            v.description('Certificate status (valid, expiring, expired, invalid)'),
          ),
          target: v.pipe(
            v.string(),
            v.description('Certificate target (service name or hostname)'),
          ),
        }),
      ),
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
    v.object({
      certificate: v.pipe(v.string(), v.description('Root CA certificate in PEM format')),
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
  .input(v.object({ service_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceKnownTypes = os
  .route({
    method: 'GET',
    path: '/api/service/known_types',
    tags: ['Service'],
    description:
      "\n        Get a list of known service types, e.g. 'alertmanager',\n        'node-exporter', 'osd' or 'rgw'.\n        ",
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceServiceName = os
  .route({ method: 'GET', path: '/api/service/{service_name}', tags: ['Service'] })
  .input(v.object({ service_name: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ service_name: v.string(), service_spec: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ service_name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceServiceNameDaemons = os
  .route({ method: 'GET', path: '/api/service/{service_name}/daemons', tags: ['Service'] })
  .input(v.object({ service_name: v.string() }))
  .output(v.object({}))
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
    v.object({
      names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          default: v.pipe(v.boolean(), v.description('Default Settings')),
          name: v.pipe(v.string(), v.description('Settings Name')),
          type: v.pipe(v.string(), v.description('Type of Settings')),
          value: v.pipe(v.boolean(), v.description('Settings Value')),
        }),
      ),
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSettingsName = os
  .route({
    method: 'GET',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    description:
      '\n        Get the given option.\n        :param name: The name of the option.\n        :return: Returns a dict containing the name, type,\n        default value and current value of the given option.\n        :rtype: dict\n        ',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSettingsName = os
  .route({
    method: 'PUT',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    successDescription: 'Resource updated.',
  })
  .input(v.object({ name: v.string(), value: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSettingsName = os
  .route({
    method: 'DELETE',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({}))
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
    v.array(
      v.partial(
        v.object({
          auth_mode: v.pipe(v.string(), v.description("Either 'active-directory' or 'user'")),
          cluster_id: v.pipe(v.string(), v.description('Unique identifier for the cluster')),
          custom_dns: v.pipe(
            v.array(v.string()),
            v.description('List of custom DNS server addresses'),
          ),
          domain_settings: v.pipe(
            v.object({
              join_sources: v.pipe(
                v.array(
                  v.object({
                    ref: v.pipe(
                      v.string(),
                      v.description('Reference identifier for the join auth resource'),
                    ),
                    source_type: v.pipe(v.string(), v.description('resource')),
                  }),
                ),
                v.description('List of join auth sources for domain settings'),
              ),
              realm: v.pipe(v.string(), v.description("Domain realm, e.g., 'DOMAIN1.SINK.TEST'")),
            }),
            v.description('Domain-specific settings for active-directory auth mode'),
          ),
          intent: v.pipe(
            v.string(),
            v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
          ),
          placement: v.pipe(
            v.object({
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of instances to place'),
              ),
            }),
            v.description('Placement configuration for the resource'),
          ),
          public_addrs: v.pipe(
            v.array(
              v.object({
                address: v.pipe(
                  v.string(),
                  v.description(
                    "This address will be assigned to one of the host's network devices",
                  ),
                ),
                destination: v.pipe(
                  v.string(),
                  v.description('Defines where the system will assign the managed IPs.'),
                ),
              }),
            ),
            v.description('Public Address'),
          ),
          resource_type: v.pipe(v.string(), v.description('ceph.smb.cluster')),
          user_group_settings: v.pipe(
            v.array(
              v.object({
                ref: v.pipe(
                  v.string(),
                  v.description('Reference identifier for the user group resource'),
                ),
                source_type: v.pipe(v.string(), v.description('resource')),
              }),
            ),
            v.description('User group settings for user auth mode'),
          ),
        }),
      ),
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
  .input(v.object({ cluster_resource: v.pipe(v.string(), v.description('cluster_resource')) }))
  .output(
    v.object({
      results: v.pipe(
        v.array(
          v.object({
            resource: v.pipe(
              v.object({
                auth_mode: v.pipe(v.string(), v.description("Either 'active-directory' or 'user'")),
                cluster_id: v.pipe(v.string(), v.description('Unique identifier for the cluster')),
                custom_dns: v.pipe(
                  v.array(v.string()),
                  v.description('List of custom DNS server addresses'),
                ),
                domain_settings: v.pipe(
                  v.object({
                    join_sources: v.pipe(
                      v.array(
                        v.object({
                          ref: v.pipe(
                            v.string(),
                            v.description('Reference identifier for the join auth resource'),
                          ),
                          source_type: v.pipe(v.string(), v.description('resource')),
                        }),
                      ),
                      v.description('List of join auth sources for domain settings'),
                    ),
                    realm: v.pipe(
                      v.string(),
                      v.description("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
                    ),
                  }),
                  v.description('Domain-specific settings for active-directory auth mode'),
                ),
                intent: v.pipe(
                  v.string(),
                  v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
                ),
                placement: v.pipe(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of instances to place'),
                    ),
                  }),
                  v.description('Placement configuration for the resource'),
                ),
                public_addrs: v.pipe(
                  v.array(
                    v.object({
                      address: v.pipe(
                        v.string(),
                        v.description(
                          "This address will be assigned to one of the host's network devices",
                        ),
                      ),
                      destination: v.pipe(
                        v.string(),
                        v.description('Defines where the system will assign the managed IPs.'),
                      ),
                    }),
                  ),
                  v.description('Public Address'),
                ),
                resource_type: v.pipe(v.string(), v.description('ceph.smb.cluster')),
                user_group_settings: v.pipe(
                  v.array(
                    v.object({
                      ref: v.pipe(
                        v.string(),
                        v.description('Reference identifier for the user group resource'),
                      ),
                      source_type: v.pipe(v.string(), v.description('resource')),
                    }),
                  ),
                  v.description('User group settings for user auth mode'),
                ),
              }),
              v.description('Resource'),
            ),
            state: v.pipe(
              v.string(),
              v.description(
                "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              ),
            ),
            success: v.pipe(
              v.boolean(),
              v.description('Indicates if the operation was successful'),
            ),
          }),
        ),
        v.description('List of operation results'),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Indicates if the overall operation was successful'),
      ),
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
  .input(v.object({ cluster_id: v.string() }))
  .output(
    v.object({
      auth_mode: v.pipe(v.string(), v.description("Either 'active-directory' or 'user'")),
      cluster_id: v.pipe(v.string(), v.description('Unique identifier for the cluster')),
      custom_dns: v.pipe(v.array(v.string()), v.description('List of custom DNS server addresses')),
      domain_settings: v.pipe(
        v.object({
          join_sources: v.pipe(
            v.array(
              v.object({
                ref: v.pipe(
                  v.string(),
                  v.description('Reference identifier for the join auth resource'),
                ),
                source_type: v.pipe(v.string(), v.description('resource')),
              }),
            ),
            v.description('List of join auth sources for domain settings'),
          ),
          realm: v.pipe(v.string(), v.description("Domain realm, e.g., 'DOMAIN1.SINK.TEST'")),
        }),
        v.description('Domain-specific settings for active-directory auth mode'),
      ),
      intent: v.pipe(
        v.string(),
        v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
      ),
      placement: v.pipe(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of instances to place'),
          ),
        }),
        v.description('Placement configuration for the resource'),
      ),
      public_addrs: v.pipe(
        v.array(
          v.object({
            address: v.pipe(
              v.string(),
              v.description("This address will be assigned to one of the host's network devices"),
            ),
            destination: v.pipe(
              v.string(),
              v.description('Defines where the system will assign the managed IPs.'),
            ),
          }),
        ),
        v.description('Public Address'),
      ),
      resource_type: v.pipe(v.string(), v.description('ceph.smb.cluster')),
      user_group_settings: v.pipe(
        v.array(
          v.object({
            ref: v.pipe(
              v.string(),
              v.description('Reference identifier for the user group resource'),
            ),
            source_type: v.pipe(v.string(), v.description('resource')),
          }),
        ),
        v.description('User group settings for user auth mode'),
      ),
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
  .input(v.object({ cluster_id: v.string() }))
  .output(v.object({}))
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
    v.array(
      v.partial(
        v.object({
          auth: v.pipe(
            v.object({
              password: v.pipe(v.string(), v.description('Password for authentication')),
              username: v.pipe(v.string(), v.description('Username for authentication')),
            }),
            v.description('Authentication credentials'),
          ),
          auth_id: v.pipe(
            v.string(),
            v.description('Unique identifier for the join auth resource'),
          ),
          intent: v.pipe(
            v.string(),
            v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
          ),
          linked_to_cluster: v.pipe(
            v.string(),
            v.description(
              'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
            ),
          ),
          resource_type: v.pipe(v.string(), v.description('ceph.smb.join.auth')),
        }),
      ),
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
  .input(v.object({ join_auth: v.string() }))
  .output(
    v.object({
      results: v.pipe(
        v.array(
          v.object({
            resource: v.pipe(
              v.object({
                auth: v.pipe(
                  v.object({
                    password: v.pipe(v.string(), v.description('Password for authentication')),
                    username: v.pipe(v.string(), v.description('Username for authentication')),
                  }),
                  v.description('Authentication credentials'),
                ),
                auth_id: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the join auth resource'),
                ),
                intent: v.pipe(
                  v.string(),
                  v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
                ),
                linked_to_cluster: v.pipe(
                  v.string(),
                  v.description(
                    'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                  ),
                ),
                resource_type: v.pipe(v.string(), v.description('ceph.smb.join.auth')),
              }),
              v.description('Resource'),
            ),
            state: v.pipe(
              v.string(),
              v.description(
                "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              ),
            ),
            success: v.pipe(
              v.boolean(),
              v.description('Indicates if the operation was successful'),
            ),
          }),
        ),
        v.description('List of operation results'),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Indicates if the overall operation was successful'),
      ),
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
  .input(v.object({ auth_id: v.string() }))
  .output(
    v.object({
      auth: v.pipe(
        v.object({
          password: v.pipe(v.string(), v.description('Password for authentication')),
          username: v.pipe(v.string(), v.description('Username for authentication')),
        }),
        v.description('Authentication credentials'),
      ),
      auth_id: v.pipe(v.string(), v.description('Unique identifier for the join auth resource')),
      intent: v.pipe(
        v.string(),
        v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
      ),
      linked_to_cluster: v.pipe(
        v.string(),
        v.description(
          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        ),
      ),
      resource_type: v.pipe(v.string(), v.description('ceph.smb.join.auth')),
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
  .input(v.object({ auth_id: v.string() }))
  .output(v.object({}))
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
  .input(v.object({ cluster_id: v.optional(v.string()) }))
  .output(
    v.object({
      browseable: v.pipe(v.boolean(), v.description('Indicates if the share is browseable')),
      cephfs: v.pipe(
        v.object({
          path: v.pipe(v.string(), v.description('Path within the CephFS file system')),
          provider: v.pipe(
            v.string(),
            v.description("Provider of the CephFS share, e.g., 'samba-vfs'"),
          ),
          subvolume: v.pipe(v.string(), v.description('Subvolume within the CephFS file system')),
          subvolumegroup: v.pipe(
            v.string(),
            v.description('Subvolume Group in CephFS file system'),
          ),
          volume: v.pipe(v.string(), v.description('Name of the CephFS file system')),
        }),
        v.description('Configuration for the CephFS share'),
      ),
      cluster_id: v.pipe(v.string(), v.description('Unique identifier for the cluster')),
      intent: v.pipe(
        v.string(),
        v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
      ),
      name: v.pipe(v.string(), v.description('Name of the share')),
      read_bw_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max read bandwidth B/s (0=disabled)'),
      ),
      read_delay_max: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max read delay in seconds (0-300)'),
      ),
      read_iops_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max read IOPS (0=disabled)'),
      ),
      readonly: v.pipe(v.boolean(), v.description('Indicates if the share is read-only')),
      resource_type: v.pipe(v.string(), v.description('ceph.smb.share')),
      share_id: v.pipe(v.string(), v.description('Unique identifier for the share')),
      write_bw_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max write bandwidth B/s (0=disabled)'),
      ),
      write_delay_max: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max write delay in seconds (0-300)'),
      ),
      write_iops_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max write IOPS (0=disabled)'),
      ),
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
  .input(v.object({ share_resource: v.pipe(v.string(), v.description('share_resource')) }))
  .output(
    v.object({
      results: v.pipe(
        v.array(
          v.object({
            resource: v.pipe(
              v.object({
                browseable: v.pipe(
                  v.boolean(),
                  v.description('Indicates if the share is browseable'),
                ),
                cephfs: v.pipe(
                  v.object({
                    path: v.pipe(v.string(), v.description('Path within the CephFS file system')),
                    provider: v.pipe(
                      v.string(),
                      v.description("Provider of the CephFS share, e.g., 'samba-vfs'"),
                    ),
                    subvolume: v.pipe(
                      v.string(),
                      v.description('Subvolume within the CephFS file system'),
                    ),
                    subvolumegroup: v.pipe(
                      v.string(),
                      v.description('Subvolume Group in CephFS file system'),
                    ),
                    volume: v.pipe(v.string(), v.description('Name of the CephFS file system')),
                  }),
                  v.description('Configuration for the CephFS share'),
                ),
                cluster_id: v.pipe(v.string(), v.description('Unique identifier for the cluster')),
                intent: v.pipe(
                  v.string(),
                  v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
                ),
                name: v.pipe(v.string(), v.description('Name of the share')),
                read_bw_limit: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('QoS: max read bandwidth B/s (0=disabled)'),
                ),
                read_delay_max: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('QoS: max read delay in seconds (0-300)'),
                ),
                read_iops_limit: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('QoS: max read IOPS (0=disabled)'),
                ),
                readonly: v.pipe(v.boolean(), v.description('Indicates if the share is read-only')),
                resource_type: v.pipe(v.string(), v.description('ceph.smb.share')),
                share_id: v.pipe(v.string(), v.description('Unique identifier for the share')),
                write_bw_limit: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('QoS: max write bandwidth B/s (0=disabled)'),
                ),
                write_delay_max: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('QoS: max write delay in seconds (0-300)'),
                ),
                write_iops_limit: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('QoS: max write IOPS (0=disabled)'),
                ),
              }),
              v.description('Resource'),
            ),
            state: v.pipe(
              v.string(),
              v.description(
                "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              ),
            ),
            success: v.pipe(
              v.boolean(),
              v.description('Indicates if the operation was successful'),
            ),
          }),
        ),
        v.description('List of operation results'),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Indicates if the overall operation was successful'),
      ),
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
    v.object({
      cluster_id: v.pipe(v.string(), v.description('Unique identifier for the cluster')),
      read_bw_limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Max read bandwidth B/s (0=disabled)'),
        ),
      ),
      read_delay_max: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Max read delay in seconds (0-300)')),
      ),
      read_iops_limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Max read IOPS (0=disabled, 0-1000000)'),
        ),
      ),
      share_id: v.pipe(v.string(), v.description('Unique identifier for the share')),
      write_bw_limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Max write bandwidth B/s (0=disabled)'),
        ),
      ),
      write_delay_max: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Max write delay in seconds (0-300)'),
        ),
      ),
      write_iops_limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Max write IOPS (0=disabled, 0-1000000)'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbShareClusterIdShareId = os
  .route({
    method: 'GET',
    path: '/api/smb/share/{cluster_id}/{share_id}',
    tags: ['SMB'],
    summary: 'Get an smb share',
    description: '\n        Get an smb share by cluster and share id\n        ',
  })
  .input(v.object({ cluster_id: v.string(), share_id: v.string() }))
  .output(
    v.object({
      browseable: v.pipe(v.boolean(), v.description('Indicates if the share is browseable')),
      cephfs: v.pipe(
        v.object({
          path: v.pipe(v.string(), v.description('Path within the CephFS file system')),
          provider: v.pipe(
            v.string(),
            v.description("Provider of the CephFS share, e.g., 'samba-vfs'"),
          ),
          subvolume: v.pipe(v.string(), v.description('Subvolume within the CephFS file system')),
          subvolumegroup: v.pipe(
            v.string(),
            v.description('Subvolume Group in CephFS file system'),
          ),
          volume: v.pipe(v.string(), v.description('Name of the CephFS file system')),
        }),
        v.description('Configuration for the CephFS share'),
      ),
      cluster_id: v.pipe(v.string(), v.description('Unique identifier for the cluster')),
      intent: v.pipe(
        v.string(),
        v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
      ),
      name: v.pipe(v.string(), v.description('Name of the share')),
      read_bw_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max read bandwidth B/s (0=disabled)'),
      ),
      read_delay_max: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max read delay in seconds (0-300)'),
      ),
      read_iops_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max read IOPS (0=disabled)'),
      ),
      readonly: v.pipe(v.boolean(), v.description('Indicates if the share is read-only')),
      resource_type: v.pipe(v.string(), v.description('ceph.smb.share')),
      share_id: v.pipe(v.string(), v.description('Unique identifier for the share')),
      write_bw_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max write bandwidth B/s (0=disabled)'),
      ),
      write_delay_max: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max write delay in seconds (0-300)'),
      ),
      write_iops_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('QoS: max write IOPS (0=disabled)'),
      ),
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
  .input(v.object({ cluster_id: v.string(), share_id: v.string() }))
  .output(v.object({}))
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
    v.array(
      v.partial(
        v.object({
          intent: v.pipe(
            v.string(),
            v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
          ),
          linked_to_cluster: v.pipe(
            v.string(),
            v.description(
              'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
            ),
          ),
          resource_type: v.pipe(v.string(), v.description('ceph.smb.usersgroups')),
          users_groups_id: v.pipe(
            v.string(),
            v.description('A short string identifying the usersgroups resource'),
          ),
          values: v.pipe(
            v.object({
              groups: v.pipe(
                v.array(
                  v.object({ name: v.pipe(v.string(), v.description('The name of the group')) }),
                ),
                v.description('List of group objects, each containing a name'),
              ),
              users: v.pipe(
                v.array(
                  v.object({
                    name: v.pipe(v.string(), v.description('The user name')),
                    password: v.pipe(v.string(), v.description('The password for the user')),
                  }),
                ),
                v.description('List of user objects, each containing a name and password'),
              ),
            }),
            v.description('Required object containing users and groups information'),
          ),
        }),
      ),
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
  .input(v.object({ usersgroups: v.string() }))
  .output(
    v.object({
      results: v.pipe(
        v.array(
          v.object({
            resource: v.pipe(
              v.object({
                results: v.pipe(
                  v.array(
                    v.object({
                      resource: v.pipe(
                        v.object({
                          auth: v.pipe(
                            v.object({
                              password: v.pipe(
                                v.string(),
                                v.description('Password for authentication'),
                              ),
                              username: v.pipe(
                                v.string(),
                                v.description('Username for authentication'),
                              ),
                            }),
                            v.description('Authentication credentials'),
                          ),
                          auth_id: v.pipe(
                            v.string(),
                            v.description('Unique identifier for the join auth resource'),
                          ),
                          intent: v.pipe(
                            v.string(),
                            v.description(
                              "Desired state of the resource, e.g., 'present' or 'removed'",
                            ),
                          ),
                          linked_to_cluster: v.pipe(
                            v.string(),
                            v.description(
                              'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                            ),
                          ),
                          resource_type: v.pipe(v.string(), v.description('ceph.smb.join.auth')),
                        }),
                        v.description('Resource'),
                      ),
                      state: v.pipe(
                        v.string(),
                        v.description(
                          "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                        ),
                      ),
                      success: v.pipe(
                        v.boolean(),
                        v.description('Indicates if the operation was successful'),
                      ),
                    }),
                  ),
                  v.description('List of operation results'),
                ),
                success: v.pipe(
                  v.boolean(),
                  v.description('Indicates if the overall operation was successful'),
                ),
              }),
              v.description('Resource'),
            ),
            state: v.pipe(
              v.string(),
              v.description(
                "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              ),
            ),
            success: v.pipe(
              v.boolean(),
              v.description('Indicates if the operation was successful'),
            ),
          }),
        ),
        v.description('List of operation results'),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Indicates if the overall operation was successful'),
      ),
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
  .input(v.object({ users_groups_id: v.string() }))
  .output(
    v.object({
      intent: v.pipe(
        v.string(),
        v.description("Desired state of the resource, e.g., 'present' or 'removed'"),
      ),
      linked_to_cluster: v.pipe(
        v.string(),
        v.description(
          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        ),
      ),
      resource_type: v.pipe(v.string(), v.description('ceph.smb.usersgroups')),
      users_groups_id: v.pipe(
        v.string(),
        v.description('A short string identifying the usersgroups resource'),
      ),
      values: v.pipe(
        v.object({
          groups: v.pipe(
            v.array(v.object({ name: v.pipe(v.string(), v.description('The name of the group')) })),
            v.description('List of group objects, each containing a name'),
          ),
          users: v.pipe(
            v.array(
              v.object({
                name: v.pipe(v.string(), v.description('The user name')),
                password: v.pipe(v.string(), v.description('The password for the user')),
              }),
            ),
            v.description('List of user objects, each containing a name and password'),
          ),
        }),
        v.description('Required object containing users and groups information'),
      ),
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
  .input(v.object({ users_groups_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSummary = os
  .route({ method: 'GET', path: '/api/summary', tags: ['Summary'], summary: 'Display Summary' })
  .output(
    v.object({
      executing_tasks: v.pipe(v.array(v.string()), v.description('')),
      finished_tasks: v.pipe(
        v.array(
          v.object({
            begin_time: v.pipe(v.string(), v.description('')),
            duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            end_time: v.pipe(v.string(), v.description('')),
            exception: v.pipe(v.string(), v.description('')),
            metadata: v.pipe(
              v.object({ pool: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) }),
              v.description(''),
            ),
            name: v.pipe(v.string(), v.description('')),
            progress: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            ret_value: v.pipe(v.string(), v.description('')),
            success: v.pipe(v.boolean(), v.description('')),
          }),
        ),
        v.description(''),
      ),
      have_mon_connection: v.pipe(v.string(), v.description('')),
      health_status: v.pipe(v.string(), v.description('')),
      mgr_host: v.pipe(v.string(), v.description('')),
      mgr_id: v.pipe(v.string(), v.description('')),
      rbd_mirroring: v.pipe(
        v.object({
          errors: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          warnings: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
        v.description(''),
      ),
      version: v.pipe(v.string(), v.description('')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTask = os
  .route({ method: 'GET', path: '/api/task', tags: ['Task'], summary: 'Display Tasks' })
  .input(
    v.object({
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      executing_tasks: v.pipe(v.string(), v.description('ongoing executing tasks')),
      finished_tasks: v.pipe(
        v.array(
          v.object({
            begin_time: v.pipe(v.string(), v.description('Task begin time')),
            duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            end_time: v.pipe(v.string(), v.description('Task end time')),
            exception: v.pipe(v.boolean(), v.description('')),
            metadata: v.pipe(
              v.object({ pool: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) }),
              v.description(''),
            ),
            name: v.pipe(v.string(), v.description('finished tasks name')),
            progress: v.pipe(v.pipe(v.number(), v.integer()), v.description('Progress of tasks')),
            ret_value: v.pipe(v.boolean(), v.description('')),
            success: v.pipe(v.boolean(), v.description('')),
          }),
        ),
        v.description(''),
      ),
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
  .input(v.object({ enable: v.optional(v.boolean(), true), license_name: v.optional(v.string()) }))
  .output(v.object({}))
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
    v.object({
      device_report: v.pipe(v.string(), v.description('')),
      report: v.pipe(
        v.object({
          balancer: v.pipe(
            v.object({
              active: v.pipe(v.boolean(), v.description('')),
              mode: v.pipe(v.string(), v.description('')),
            }),
            v.description(''),
          ),
          channels: v.pipe(v.array(v.string()), v.description('')),
          channels_available: v.pipe(v.array(v.string()), v.description('')),
          config: v.pipe(
            v.object({
              active_changed: v.pipe(v.array(v.string()), v.description('')),
              cluster_changed: v.pipe(v.array(v.string()), v.description('')),
            }),
            v.description(''),
          ),
          crashes: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
          created: v.pipe(v.string(), v.description('')),
          crush: v.pipe(
            v.object({
              bucket_algs: v.pipe(
                v.object({ straw2: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) }),
                v.description(''),
              ),
              bucket_sizes: v.pipe(
                v.object({
                  '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  '3': v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                }),
                v.description(''),
              ),
              bucket_types: v.pipe(
                v.object({
                  '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  '11': v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                }),
                v.description(''),
              ),
              compat_weight_set: v.pipe(v.boolean(), v.description('')),
              device_classes: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
              num_buckets: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_devices: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_rules: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_types: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_weight_sets: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              tunables: v.pipe(
                v.object({
                  allowed_bucket_algs: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  choose_local_fallback_tries: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(''),
                  ),
                  choose_local_tries: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  choose_total_tries: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  chooseleaf_descend_once: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(''),
                  ),
                  chooseleaf_stable: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  chooseleaf_vary_r: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  has_v2_rules: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  has_v3_rules: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  has_v4_buckets: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  has_v5_rules: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  legacy_tunables: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  minimum_required_version: v.pipe(v.string(), v.description('')),
                  optimal_tunables: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                  profile: v.pipe(v.string(), v.description('')),
                  require_feature_tunables: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(''),
                  ),
                  require_feature_tunables2: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(''),
                  ),
                  require_feature_tunables3: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(''),
                  ),
                  require_feature_tunables5: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(''),
                  ),
                  straw_calc_version: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                }),
                v.description(''),
              ),
            }),
            v.description(''),
          ),
          fs: v.pipe(
            v.object({
              count: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              feature_flags: v.pipe(
                v.object({
                  enable_multiple: v.pipe(v.boolean(), v.description('')),
                  ever_enabled_multiple: v.pipe(v.boolean(), v.description('')),
                }),
                v.description(''),
              ),
              filesystems: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
              num_standby_mds: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              total_num_mds: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
          hosts: v.pipe(
            v.object({
              num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_with_mds: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_with_mgr: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_with_mon: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              num_with_osd: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
          leaderboard: v.pipe(v.boolean(), v.description('')),
          license: v.pipe(v.string(), v.description('')),
          metadata: v.pipe(
            v.object({
              mon: v.pipe(
                v.object({
                  arch: v.pipe(
                    v.object({
                      x86_64: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    }),
                    v.description(''),
                  ),
                  ceph_version: v.pipe(
                    v.object({
                      'ceph version 16.0.0-3151-gf202994fcf': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  cpu: v.pipe(
                    v.object({
                      'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  distro: v.pipe(
                    v.object({
                      centos: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    }),
                    v.description(''),
                  ),
                  distro_description: v.pipe(
                    v.object({
                      'CentOS Linux 8 (Core)': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  kernel_description: v.pipe(
                    v.object({
                      '#1 SMP Wed Jul 1 19:53:01 UTC 2020': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  kernel_version: v.pipe(
                    v.object({
                      '5.7.7-200.fc32.x86_64': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  os: v.pipe(
                    v.object({ Linux: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) }),
                    v.description(''),
                  ),
                }),
                v.description(''),
              ),
              osd: v.pipe(
                v.object({
                  arch: v.pipe(
                    v.object({
                      x86_64: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    }),
                    v.description(''),
                  ),
                  ceph_version: v.pipe(
                    v.object({
                      'ceph version 16.0.0-3151-gf202994fcf': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  cpu: v.pipe(
                    v.object({
                      'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  distro: v.pipe(
                    v.object({
                      centos: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    }),
                    v.description(''),
                  ),
                  distro_description: v.pipe(
                    v.object({
                      'CentOS Linux 8 (Core)': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  kernel_description: v.pipe(
                    v.object({
                      '#1 SMP Wed Jul 1 19:53:01 UTC 2020': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  kernel_version: v.pipe(
                    v.object({
                      '5.7.7-200.fc32.x86_64': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(''),
                      ),
                    }),
                    v.description(''),
                  ),
                  os: v.pipe(
                    v.object({ Linux: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) }),
                    v.description(''),
                  ),
                  osd_objectstore: v.pipe(
                    v.object({
                      bluestore: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    }),
                    v.description(''),
                  ),
                  rotational: v.pipe(
                    v.object({ '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('')) }),
                    v.description(''),
                  ),
                }),
                v.description(''),
              ),
            }),
            v.description(''),
          ),
          mon: v.pipe(
            v.object({
              count: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              features: v.pipe(
                v.object({
                  optional: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('')),
                  persistent: v.pipe(v.array(v.string()), v.description('')),
                }),
                v.description(''),
              ),
              ipv4_addr_mons: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              ipv6_addr_mons: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              min_mon_release: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              v1_addr_mons: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              v2_addr_mons: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
          osd: v.pipe(
            v.object({
              cluster_network: v.pipe(v.boolean(), v.description('')),
              count: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              require_min_compat_client: v.pipe(v.string(), v.description('')),
              require_osd_release: v.pipe(v.string(), v.description('')),
            }),
            v.description(''),
          ),
          pools: v.pipe(
            v.array(
              v.object({
                cache_mode: v.pipe(v.string(), v.description('')),
                erasure_code_profile: v.pipe(v.string(), v.description('')),
                min_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                pg_autoscale_mode: v.pipe(v.string(), v.description('')),
                pg_num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                pgp_num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                pool: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                size: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                target_max_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                target_max_objects: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                type: v.pipe(v.string(), v.description('')),
              }),
            ),
            v.description(''),
          ),
          rbd: v.pipe(
            v.object({
              mirroring_by_pool: v.pipe(v.array(v.boolean()), v.description('')),
              num_images_by_pool: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(''),
              ),
              num_pools: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
          report_id: v.pipe(v.string(), v.description('')),
          report_timestamp: v.pipe(v.string(), v.description('')),
          report_version: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          rgw: v.pipe(
            v.object({
              count: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              frontends: v.pipe(v.array(v.string()), v.description('')),
              zonegroups: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              zones: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
          services: v.pipe(
            v.object({ rgw: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) }),
            v.description(''),
          ),
          usage: v.pipe(
            v.object({
              pg_num: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              pools: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              total_avail_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              total_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              total_used_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            }),
            v.description(''),
          ),
        }),
        v.description(''),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUser = os
  .route({ method: 'GET', path: '/api/user', tags: ['User'], summary: 'Get List Of Users' })
  .output(
    v.object({
      email: v.pipe(v.string(), v.description('User email address')),
      enabled: v.pipe(v.boolean(), v.description('Is the user enabled?')),
      lastUpdate: v.pipe(v.pipe(v.number(), v.integer()), v.description('Details last updated')),
      name: v.pipe(v.string(), v.description('User Name')),
      pwdExpirationDate: v.pipe(v.string(), v.description('Password Expiration date')),
      pwdUpdateRequired: v.pipe(v.boolean(), v.description('Is Password Update Required?')),
      roles: v.pipe(v.array(v.string()), v.description('User Roles')),
      username: v.pipe(v.string(), v.description('Username of the user')),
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
    v.object({
      email: v.optional(v.string()),
      enabled: v.optional(v.boolean(), true),
      name: v.optional(v.string()),
      password: v.optional(v.string()),
      pwdExpirationDate: v.optional(v.string()),
      pwdUpdateRequired: v.optional(v.boolean(), true),
      roles: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      old_password: v.optional(v.string()),
      password: v.string(),
      username: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserUsername = os
  .route({ method: 'GET', path: '/api/user/{username}', tags: ['User'] })
  .input(v.object({ username: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserUsername = os
  .route({
    method: 'PUT',
    path: '/api/user/{username}',
    tags: ['User'],
    successDescription: 'Resource updated.',
  })
  .input(
    v.object({
      username: v.string(),
      email: v.optional(v.string()),
      enabled: v.optional(v.string()),
      name: v.optional(v.string()),
      password: v.optional(v.string()),
      pwdExpirationDate: v.optional(v.string()),
      pwdUpdateRequired: v.optional(v.optional(v.boolean(), false)),
      roles: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserUsername = os
  .route({
    method: 'DELETE',
    path: '/api/user/{username}',
    tags: ['User'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(v.object({ username: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserUsernameChangePassword = os
  .route({
    method: 'POST',
    path: '/api/user/{username}/change_password',
    tags: ['UserChangePassword'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(v.object({ username: v.string(), new_password: v.string(), old_password: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
