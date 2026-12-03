import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      password: type('string').describe('Password'),
      'ttl?': type('number.integer').describe('Token Time to Live (in hours)'),
      username: type('string').describe('Username'),
    }),
  )
  .output(
    type({
      permissions: type({ cephfs: type('string[]').describe('') }).describe(
        'List of permissions acquired',
      ),
      pwdExpirationDate: type('string').describe('Password expiration date'),
      pwdUpdateRequired: type('boolean').describe('Is password update required?'),
      sso: type('boolean').describe('Uses single sign on?'),
      token: type('string').describe('Authentication Token'),
      username: type('string').describe('Username'),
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
  .input(type({ token: type('string') }))
  .output(
    type({
      permissions: type({ cephfs: type('string[]').describe('') }).describe(
        'List of permissions acquired',
      ),
      pwdUpdateRequired: type('boolean').describe('Is password update required?'),
      sso: type('boolean').describe('Uses single sign on?'),
      username: type('string').describe('Username'),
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
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImage = os
  .route({ method: 'GET', path: '/api/block/image', tags: ['Rbd'], summary: 'Display Rbd Images' })
  .input(
    type({
      'pool_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'namespace?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'pool_name?': type('string').describe('pool name'),
        'value?': type('string[]').describe(''),
      }),
    ).array(),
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
    type({
      'configuration?': 'string',
      'data_pool?': 'string',
      'features?': 'string',
      'metadata?': 'string',
      'mirror_mode?': 'string',
      name: 'string',
      'namespace?': 'string',
      'obj_size?': 'number.integer',
      pool_name: 'string',
      'schedule_interval?': 'string',
      size: 'number.integer',
      'stripe_count?': 'number.integer',
      'stripe_unit?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageCloneFormatVersion = os
  .route({
    method: 'GET',
    path: '/api/block/image/clone_format_version',
    tags: ['Rbd'],
    description: 'Return the RBD clone format version.\n        ',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageDefaultFeatures = os
  .route({ method: 'GET', path: '/api/block/image/default_features', tags: ['Rbd'] })
  .output(type({}))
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
    type({
      'pool_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type(
      type({
        'pool_name?': type('string').describe('pool name'),
        'status?': type('number.integer').describe(''),
        'value?': type('string[]').describe(''),
      }),
    ).array(),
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
    type({
      'pool_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      image_id_spec: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
  .input(type({ image_id_spec: type('string'), new_image_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockImageImageSpec = os
  .route({
    method: 'GET',
    path: '/api/block/image/{image_spec}',
    tags: ['Rbd'],
    summary: 'Get Rbd Image Info',
  })
  .input(
    type({
      image_spec: type('string'),
      'omit_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        'pool_name?': type('string').describe('pool name'),
        'value?': type('string[]').describe(''),
      }),
    ).array(),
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
    type({
      image_spec: type('string'),
      'configuration?': type('string'),
      'enable_mirror?': type('string'),
      'features?': type('string'),
      'force?': type('boolean'),
      'image_mirror_mode?': type('string'),
      'metadata?': type('string'),
      'mirror_mode?': type('string'),
      'name?': type('string'),
      'primary?': type('string'),
      'remove_scheduling?': type('boolean'),
      'resync?': type('boolean'),
      'schedule_interval?': type('string'),
      'schedule_level?': type('string'),
      'size?': type('number.integer'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockImageImageSpec = os
  .route({
    method: 'DELETE',
    path: '/api/block/image/{image_spec}',
    tags: ['Rbd'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ image_spec: type('string') }))
  .output(type({}))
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
    type({
      image_spec: type('string'),
      'configuration?': type('string'),
      'data_pool?': type('string'),
      dest_image_name: type('string'),
      dest_namespace: type('string'),
      dest_pool_name: type('string'),
      'features?': type('string'),
      'metadata?': type('string'),
      'obj_size?': type('number.integer'),
      'snapshot_name?': type('string'),
      'stripe_count?': type('number.integer'),
      'stripe_unit?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecFlatten = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/flatten',
    tags: ['Rbd'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ image_spec: type('string') }))
  .output(type({}))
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
  .input(type({ image_spec: type('string'), 'delay?': type('number.integer') }))
  .output(type({}))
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
    type({
      image_spec: type('string'),
      mirrorImageSnapshot: type('string'),
      snapshot_name: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockImageImageSpecSnapSnapshotName = os
  .route({
    method: 'PUT',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}',
    tags: ['RbdSnapshot'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      image_spec: type('string'),
      snapshot_name: type('string'),
      'is_protected?': type('boolean'),
      'new_snap_name?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockImageImageSpecSnapSnapshotName = os
  .route({
    method: 'DELETE',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}',
    tags: ['RbdSnapshot'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ image_spec: type('string'), snapshot_name: type('string') }))
  .output(type({}))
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
    type({
      image_spec: type('string'),
      snapshot_name: type('string'),
      child_image_name: type('string'),
      'child_namespace?': type('string'),
      child_pool_name: type('string'),
      'clone_by_snap_id?': type('boolean'),
      'configuration?': type('string'),
      'data_pool?': type('string'),
      'features?': type('string'),
      'metadata?': type('string'),
      'obj_size?': type('number.integer'),
      'stripe_count?': type('number.integer'),
      'stripe_unit?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockImageImageSpecSnapSnapshotNameRollback = os
  .route({
    method: 'POST',
    path: '/api/block/image/{image_spec}/snap/{snapshot_name}/rollback',
    tags: ['RbdSnapshot'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ image_spec: type('string'), snapshot_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolName = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}',
    tags: ['RbdMirroringPoolMode'],
    summary: 'Display Rbd Mirroring Summary',
  })
  .input(type({ pool_name: type('string') }))
  .output(type({ mirror_mode: type('string').describe('Mirror Mode') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringPoolPoolName = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/pool/{pool_name}',
    tags: ['RbdMirroringPoolMode'],
    successDescription: 'Resource updated.',
  })
  .input(type({ pool_name: type('string'), 'mirror_mode?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockMirroringPoolPoolNameBootstrapPeer = os
  .route({
    method: 'POST',
    path: '/api/block/mirroring/pool/{pool_name}/bootstrap/peer',
    tags: ['RbdMirroringPoolBootstrap'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ pool_name: type('string'), direction: type('string'), token: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockMirroringPoolPoolNameBootstrapToken = os
  .route({
    method: 'POST',
    path: '/api/block/mirroring/pool/{pool_name}/bootstrap/token',
    tags: ['RbdMirroringPoolBootstrap'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ pool_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolNamePeer = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}/peer',
    tags: ['RbdMirroringPoolPeer'],
  })
  .input(type({ pool_name: type('string') }))
  .output(type({}))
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
    type({
      pool_name: type('string'),
      client_id: type('string'),
      cluster_name: type('string'),
      'key?': type('string'),
      'mon_host?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
  })
  .input(type({ pool_name: type('string'), peer_uuid: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      pool_name: type('string'),
      peer_uuid: type('string'),
      'client_id?': type('string'),
      'cluster_name?': type('string'),
      'key?': type('string'),
      'mon_host?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockMirroringPoolPoolNamePeerPeerUuid = os
  .route({
    method: 'DELETE',
    path: '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}',
    tags: ['RbdMirroringPoolPeer'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ pool_name: type('string'), peer_uuid: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringSiteName = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/site_name',
    tags: ['RbdMirroring'],
    summary: 'Display Rbd Mirroring sitename',
  })
  .output(type({ site_name: type('string').describe('Site Name') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBlockMirroringSiteName = os
  .route({
    method: 'PUT',
    path: '/api/block/mirroring/site_name',
    tags: ['RbdMirroring'],
    successDescription: 'Resource updated.',
  })
  .input(type({ site_name: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringSummary = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/summary',
    tags: ['RbdMirroringSummary'],
    summary: 'Display Rbd Mirroring Summary',
  })
  .output(
    type({
      content_data: type({
        daemons: type('string[]').describe(''),
        image_error: type('string[]').describe(''),
        image_ready: type('string[]').describe(''),
        image_syncing: type('string[]').describe(''),
        pools: type(
          type({
            health: type('string').describe('pool health'),
            health_color: type('string').describe(''),
            mirror_mode: type('string').describe('status'),
            name: type('string').describe('Pool name'),
            peer_uuids: type('string[]').describe(''),
          }),
        )
          .array()
          .describe('Pools'),
      }).describe(''),
      site_name: type('string').describe('site name'),
      status: type('number.integer').describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockMirroringPoolNameImageNameSummary = os
  .route({
    method: 'GET',
    path: '/api/block/mirroring/{pool_name}/{image_name}/summary',
    tags: ['RbdMirroringSummary'],
  })
  .input(type({ pool_name: type('string'), image_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroup = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group',
    tags: ['RbdGroup'],
    summary: 'List all RBD groups in a pool',
  })
  .input(
    type({
      pool_name: type('string'),
      'namespace?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type(
      type({
        'group?': type('string').describe('group name'),
        'num_images?': type('number.integer').describe(''),
      }),
    ).array(),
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
    type({
      pool_name: type('string'),
      name: type('string').describe('Name for the new group'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupName = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}',
    tags: ['RbdGroup'],
    summary: 'Get details of a specific RBD group including its member images',
  })
  .input(
    type({
      pool_name: type('string'),
      group_name: type('string'),
      'namespace?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type({
      images: type(type({}))
        .array()
        .describe('List of images in the group with their pool, namespace, and name'),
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
    type({
      pool_name: type('string'),
      group_name: type('string'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
      new_name: type('string').describe('New name for the group'),
    }),
  )
  .output(type({}))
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
    type({
      pool_name: type('string'),
      group_name: type('string'),
      'namespace?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      pool_name: type('string'),
      group_name: type('string'),
      image_name: type('string').describe('Name of the image to add to the group'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
    }),
  )
  .output(type({}))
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
    type({
      pool_name: type('string'),
      group_name: type('string'),
      image_name: type('string'),
      'namespace?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupNameSnap = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap',
    tags: ['RbdGroupSnapshot'],
    summary: 'List all snapshots of an RBD group',
  })
  .input(
    type({
      pool_name: type('string'),
      group_name: type('string'),
      'namespace?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type(
      type({
        'id?': type('string').describe('snapshot id'),
        'name?': type('string').describe('snapshot name'),
        'namespace_type?': type('number.integer').describe('namespace type'),
        'state?': type('number.integer').describe('snapshot state'),
      }),
    ).array(),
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
    type({
      pool_name: type('string'),
      group_name: type('string'),
      'flags?': type('number.integer').describe('Snapshot creation flags (optional)'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
      snapshot_name: type('string').describe('Name for the new snapshot'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName = os
  .route({
    method: 'GET',
    path: '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}',
    tags: ['RbdGroupSnapshot'],
    summary: 'Get detailed information about a specific group snapshot',
  })
  .input(
    type({
      pool_name: type('string'),
      group_name: type('string'),
      snapshot_name: type('string'),
      'namespace?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type({
      id: type('string').describe('snapshot id'),
      image_snap_name: type('string').describe('image snapshot name'),
      image_snaps: type(type({})).array().describe('image snapshots'),
      name: type('string').describe('snapshot name'),
      namespace_type: type('number.integer').describe('namespace type'),
      state: type('number.integer').describe('snapshot state'),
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
    type({
      pool_name: type('string'),
      group_name: type('string'),
      snapshot_name: type('string'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
      'new_snap_name?': type('string').describe('New name for the snapshot'),
    }),
  )
  .output(type({}))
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
    type({
      pool_name: type('string'),
      group_name: type('string'),
      snapshot_name: type('string'),
      'namespace?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      pool_name: type('string'),
      group_name: type('string'),
      snapshot_name: type('string'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlockPoolPoolNameNamespace = os
  .route({ method: 'GET', path: '/api/block/pool/{pool_name}/namespace', tags: ['RbdNamespace'] })
  .input(type({ pool_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlockPoolPoolNameNamespace = os
  .route({
    method: 'POST',
    path: '/api/block/pool/{pool_name}/namespace',
    tags: ['RbdNamespace'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ pool_name: type('string'), namespace: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBlockPoolPoolNameNamespaceNamespace = os
  .route({
    method: 'DELETE',
    path: '/api/block/pool/{pool_name}/namespace/{namespace}',
    tags: ['RbdNamespace'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ pool_name: type('string'), namespace: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfs = os
  .route({ method: 'GET', path: '/api/cephfs', tags: ['Cephfs'] })
  .output(type({}))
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
    type({
      'data_pool?': 'string',
      'metadata_pool?': 'string',
      name: 'string',
      service_spec: 'string',
    }),
  )
  .output(type({}))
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
    type({
      caps: type('string').describe('Path and given capabilities'),
      client_id: type('string').describe('Cephx user ID'),
      fs_name: type('string').describe('File system name'),
      root_squash: type('string').describe('File System Identifier'),
    }),
  )
  .output(type({}))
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
    type({
      fs_name: type('string').describe('File system name'),
      token: type('string').describe('Bootstrap token'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorDaemonStatus = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/daemon/status',
    tags: ['CephfsMirror'],
    summary: 'Get mirror daemon and peers information',
  })
  .output(
    type(
      type({
        'daemon_id?': type('number.integer').describe('Daemon ID'),
        'filesystems?': type(
          type({
            directory_count: type('number.integer').describe('Directory count'),
            filesystem_id: type('number.integer').describe('Filesystem ID'),
            name: type('string').describe('Filesystem name'),
            peers: type(
              type({
                remote: type({
                  client_name: type('string').describe('Ceph client name'),
                  cluster_name: type('string').describe('Remote site name'),
                  fs_name: type('string').describe('Remote filesystem name'),
                }).describe('Remote peer information'),
                stats: type({
                  failure_count: type('number.integer').describe('Number of sync failures'),
                  recovery_count: type('number.integer').describe('Number of peer recoveries'),
                }).describe('Peer statistics'),
                uuid: type('string').describe('Peer UUID'),
              }),
            )
              .array()
              .describe('List of peer objects'),
          }),
        )
          .array()
          .describe('List of filesystems on daemon'),
      }),
    ).array(),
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
    type({
      fs_name: type('string').describe('File system name'),
      path: type('string').describe('Directory path to mirror'),
    }),
  )
  .output(type({}))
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
  .input(type({ fs_name: type('string'), path: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorDirectoryFsName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/directory/{fs_name}',
    tags: ['CephfsMirror'],
    summary: 'List snapshot mirrored directories',
  })
  .input(type({ fs_name: type('string') }))
  .output(type({}))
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
  .input(type({ fs_name: type('string').describe('File system name') }))
  .output(type({}))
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
  .input(type({ fs_name: type('string').describe('File system name') }))
  .output(type({}))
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
    type({
      client_name: type('string').describe("Client entity's name"),
      fs_name: type('string').describe('File system name'),
      site_name: type('string').describe('Site name'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorFsName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/{fs_name}',
    tags: ['CephfsMirror'],
    summary: 'Get peers',
  })
  .input(type({ fs_name: type('string') }))
  .output(
    type(
      type({
        'uuid?': type({
          client_name: type('string').describe('Ceph client name'),
          fs_name: type('string').describe('File system name'),
          site_name: type('string').describe('Remote site name'),
        }).describe('Peer ID'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorFsNameCheckpoint = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/{fs_name}/checkpoint',
    tags: ['CephfsMirror'],
    summary: 'List checkpoints for a mirrored directory',
  })
  .input(type({ fs_name: type('string'), path: type('string') }))
  .output(
    type({
      checkpoints: type(
        type({
          created_at: type('string').describe('Checkpoint creation time'),
          error_msg: type('string').describe('Checkpoint error message'),
          snap_id: type('number.integer').describe('Snapshot ID'),
          snap_name: type('string').describe('Snapshot name'),
          status: type('string').describe('Checkpoint status'),
          updated_at: type('string').describe('Checkpoint last update time'),
        }),
      )
        .array()
        .describe('Checkpoints for the directory'),
      dir_root: type('string').describe('Mirrored directory path'),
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
    type({
      fs_name: type('string'),
      path: type('string').describe('Mirrored directory path'),
      snap_name: type('string').describe('Snapshot name'),
    }),
  )
  .output(type({}))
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
  .input(type({ fs_name: type('string'), path: type('string'), snap_name: type('string') }))
  .output(type({}))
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
    type({ fs_name: type('string'), path: type('string').describe('Mirrored directory path') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsMirrorFsNameStatus = os
  .route({
    method: 'GET',
    path: '/api/cephfs/mirror/{fs_name}/status',
    tags: ['CephfsMirror'],
    summary: 'Get snapshot mirror sync metrics',
  })
  .input(type({ fs_name: type('string'), 'path?': type('string'), 'peer_id?': type('string') }))
  .output(
    type({
      metrics: type({
        '/dir_path': type({
          peer: type({
            peer_uuid: type({
              current_syncing_snap: type({
                avg_read_throughput_bytes: type('string').describe('Average read throughput'),
                avg_write_throughput_bytes: type('string').describe('Average write throughput'),
                bytes: type({
                  sync_bytes: type('string').describe('Bytes synced so far'),
                  sync_percent: type('string').describe('Sync completion percentage'),
                  total_bytes: type('string').describe('Total bytes to sync'),
                }).describe('Byte sync progress'),
                crawl: type({
                  duration: type('string').describe('Phase duration'),
                  state: type('string').describe(
                    'Phase state, e.g. completed, in-progress, or waiting',
                  ),
                }).describe('Directory crawl progress'),
                datasync_queue_wait: type({
                  duration: type('string').describe('Phase duration'),
                  state: type('string').describe(
                    'Phase state, e.g. completed, in-progress, or waiting',
                  ),
                }).describe('Data sync queue wait progress'),
                eta: type('string').describe('Estimated time remaining for the current sync'),
                files: type({
                  sync_files: type('string').describe('Files synced so far'),
                  sync_percent: type('string').describe('Sync completion percentage'),
                  total_files: type('string').describe('Total files to sync'),
                }).describe('File sync progress'),
                id: type('number.integer').describe('Snapshot ID'),
                name: type('string').describe('Snapshot name'),
                'sync-mode': type('string').describe('Snapshot sync mode: full or delta'),
              }).describe('Snapshot currently being synchronized'),
              failure_reason: type('string').describe(
                'Last sync failure reason when state is failed',
              ),
              last_synced_snap: type({
                crawl_duration: type('string').describe('Time taken to scan directory'),
                datasync_queue_wait_duration: type('string').describe('Time in data sync queue'),
                id: type('number.integer').describe('Snapshot ID'),
                name: type('string').describe('Snapshot name'),
                sync_bytes: type('string').describe('Bytes synced for the snapshot'),
                sync_duration: type('string').describe('Snapshot sync duration'),
                sync_files: type('number.integer').describe(
                  'Number of files synced for the snapshot',
                ),
                sync_time_stamp: type('string').describe(
                  'Wall-clock time when the snapshot sync finished',
                ),
              }).describe('Last successfully synchronized snapshot'),
              metrics_updated_at: type('number').describe(
                'Wall-clock time when metrics were last updated',
              ),
              snaps_deleted: type('number.integer').describe(
                'Total number of snapshots deleted on the peer',
              ),
              snaps_renamed: type('number.integer').describe(
                'Total number of snapshots renamed on the peer',
              ),
              snaps_synced: type('number.integer').describe(
                'Total number of snapshots synchronized',
              ),
              state: type('string').describe('Mirror sync state: idle, syncing, stale, or failed'),
            }).describe('Sync statistics keyed by peer UUID'),
          }).describe('Peer sync statistics for the mirrored directory'),
        }).describe('Mirror directory metrics keyed by absolute path'),
      }).describe('Snapshot mirror sync metrics grouped by mirrored directory path'),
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
  .input(type({ fs_name: type('string'), peer_uuid: type('string') }))
  .output(type({}))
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
  .input(type({ name: type('string') }))
  .output(type({}))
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
    type({
      name: type('string').describe('Existing FS Name'),
      new_name: type('string').describe('New FS Name'),
    }),
  )
  .output(type({}))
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
    type({
      fs: 'string',
      'group?': 'string',
      path: 'string',
      'retention_policy?': 'string',
      snap_schedule: 'string',
      start: 'string',
      'subvol?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSnapshotScheduleFs = os
  .route({
    method: 'GET',
    path: '/api/cephfs/snapshot/schedule/{fs}',
    tags: ['CephFSSnapshotSchedule'],
  })
  .input(
    type({
      fs: type('string'),
      'path?': type('string'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSnapshotScheduleFsPath = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/snapshot/schedule/{fs}/{path}',
    tags: ['CephFSSnapshotSchedule'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      fs: type('string'),
      path: type('string'),
      'group?': type('string'),
      'retention_to_add?': type('string'),
      'retention_to_remove?': type('string'),
      'subvol?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      fs: type('string'),
      path: type('string'),
      'group?': type('string'),
      schedule: type('string'),
      start: type('string'),
      'subvol?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      fs: type('string'),
      path: type('string'),
      'group?': type('string'),
      schedule: type('string'),
      start: type('string'),
      'subvol?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      fs: type('string'),
      path: type('string'),
      schedule: type('string'),
      start: type('string'),
      'retention_policy?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'subvol?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSubvolume = os
  .route({
    method: 'POST',
    path: '/api/cephfs/subvolume',
    tags: ['CephFSSubvolume'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ subvol_name: 'string', vol_name: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCephfsSubvolumeGroup = os
  .route({
    method: 'POST',
    path: '/api/cephfs/subvolume/group',
    tags: ['CephfsSubvolumeGroup'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ group_name: 'string', vol_name: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
  })
  .input(
    type({
      vol_name: type('string'),
      'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({ vol_name: type('string'), group_name: type('string'), size: type('number.integer') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsSubvolumeGroupVolName = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/subvolume/group/{vol_name}',
    tags: ['CephfsSubvolumeGroup'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ vol_name: type('string'), group_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeGroupVolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/group/{vol_name}/info',
    tags: ['CephfsSubvolumeGroup'],
  })
  .input(type({ vol_name: type('string'), group_name: type('string') }))
  .output(type({}))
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
    type({
      'group_name?': 'string',
      snap_name: 'string',
      subvol_name: 'string',
      vol_name: 'string',
    }),
  )
  .output(type({}))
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
    type({
      clone_name: 'string',
      'group_name?': 'string',
      snap_name: 'string',
      subvol_name: 'string',
      'target_group_name?': 'string',
      vol_name: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeSnapshotVolNameSubvolName = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}',
    tags: ['CephfsSubvolumeSnapshot'],
  })
  .input(
    type({
      vol_name: type('string'),
      subvol_name: type('string'),
      'group_name?': type('string'),
      'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
    type({
      vol_name: type('string'),
      subvol_name: type('string'),
      snap_name: type('string'),
      'group_name?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}/info',
    tags: ['CephfsSubvolumeSnapshot'],
  })
  .input(
    type({
      vol_name: type('string'),
      subvol_name: type('string'),
      snap_name: type('string'),
      'group_name?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolName = os
  .route({ method: 'GET', path: '/api/cephfs/subvolume/{vol_name}', tags: ['CephFSSubvolume'] })
  .input(
    type({
      vol_name: type('string'),
      'group_name?': type('string'),
      'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeVolName = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/{vol_name}',
    tags: ['CephFSSubvolume'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      vol_name: type('string'),
      'group_name?': type('string'),
      size: type('number.integer'),
      subvol_name: type('string'),
    }),
  )
  .output(type({}))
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
    type({
      vol_name: type('string'),
      subvol_name: type('string'),
      'group_name?': type('string'),
      'retain_snapshots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameExists = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/exists',
    tags: ['CephFSSubvolume'],
  })
  .input(type({ vol_name: type('string'), 'group_name?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameInfo = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/info',
    tags: ['CephFSSubvolume'],
  })
  .input(
    type({ vol_name: type('string'), subvol_name: type('string'), 'group_name?': type('string') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsSubvolumeVolNameSnapshotVisibility = os
  .route({
    method: 'GET',
    path: '/api/cephfs/subvolume/{vol_name}/snapshot-visibility',
    tags: ['CephFSSubvolume'],
  })
  .input(
    type({ vol_name: type('string'), subvol_name: type('string'), 'group_name?': type('string') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCephfsSubvolumeVolNameSnapshotVisibility = os
  .route({
    method: 'PUT',
    path: '/api/cephfs/subvolume/{vol_name}/snapshot-visibility',
    tags: ['CephFSSubvolume'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      vol_name: type('string'),
      'group_name?': type('string'),
      subvol_name: type('string'),
      value: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsId = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}', tags: ['Cephfs'] })
  .input(type({ fs_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCephfsFsIdClientClientId = os
  .route({
    method: 'DELETE',
    path: '/api/cephfs/{fs_id}/client/{client_id}',
    tags: ['Cephfs'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ fs_id: type('string'), client_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdClients = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}/clients', tags: ['Cephfs'] })
  .input(type({ fs_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdGetRootDirectory = os
  .route({
    method: 'GET',
    path: '/api/cephfs/{fs_id}/get_root_directory',
    tags: ['Cephfs'],
    description:
      "\n        The root directory that can't be fetched using ls_dir (api).\n        :param fs_id: The filesystem identifier.\n        :return: The root directory\n        :rtype: dict\n        ",
  })
  .input(type({ fs_id: type('string') }))
  .output(type({}))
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
    type({
      fs_id: type('string'),
      'path?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCephfsFsIdMdsCounters = os
  .route({ method: 'GET', path: '/api/cephfs/{fs_id}/mds_counters', tags: ['Cephfs'] })
  .input(
    type({
      fs_id: type('string'),
      'counters?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
    }),
  )
  .output(type({}))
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
  .input(type({ fs_id: type('string'), path: type('string') }))
  .output(
    type({
      max_bytes: type('number.integer').describe(''),
      max_files: type('number.integer').describe(''),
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
    type({
      fs_id: type('string'),
      'max_bytes?': type('string'),
      'max_files?': type('string'),
      path: type('string'),
    }),
  )
  .output(type({}))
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
  .input(type({ fs_id: type('string'), dst_path: type('string'), src_path: type('string') }))
  .output(type({}))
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
  .input(type({ fs_id: type('string'), 'name?': type('string'), path: type('string') }))
  .output(type({}))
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
  .input(type({ fs_id: type('string'), path: type('string'), name: type('string') }))
  .output(type({}))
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
  .input(type({ fs_id: type('string'), path: type('string') }))
  .output(
    type({
      bytes: type('number.integer').describe(''),
      files: type('number.integer').describe(''),
      subdirs: type('number.integer').describe(''),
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
  .input(type({ fs_id: type('string'), path: type('string') }))
  .output(type({}))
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
  .input(type({ fs_id: type('string'), path: type('string') }))
  .output(type({}))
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
  .input(type({ fs_id: type('string'), path: type('string') }))
  .output(type({}))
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
  .input(type({ fs_id: type('string'), buf: type('string'), path: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCluster = os
  .route({
    method: 'GET',
    path: '/api/cluster',
    tags: ['Cluster'],
    summary: 'Get the cluster status',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCluster = os
  .route({
    method: 'PUT',
    path: '/api/cluster',
    tags: ['Cluster'],
    summary: 'Update the cluster status',
    successDescription: 'Resource updated.',
  })
  .input(type({ status: type('string').describe('Cluster Status') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUpgrade = os
  .route({
    method: 'GET',
    path: '/api/cluster/upgrade',
    tags: ['Upgrade'],
    summary: 'Get the available versions to upgrade',
  })
  .input(
    type({
      'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'show_all_versions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradePause = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/pause',
    tags: ['Upgrade'],
    summary: 'Pause the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradeResume = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/resume',
    tags: ['Upgrade'],
    summary: 'Resume the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(type({}))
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
    type({
      'daemon_types?': 'string',
      'host_placement?': 'string',
      'image?': 'string',
      'limit?': 'string',
      'services?': 'string',
      'version?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUpgradeStatus = os
  .route({
    method: 'GET',
    path: '/api/cluster/upgrade/status',
    tags: ['Upgrade'],
    summary: 'Get the cluster upgrade status',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterUpgradeStop = os
  .route({
    method: 'PUT',
    path: '/api/cluster/upgrade/stop',
    tags: ['Upgrade'],
    summary: 'Stop the cluster upgrade',
    successDescription: 'Resource updated.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterUser = os
  .route({
    method: 'GET',
    path: '/api/cluster/user',
    tags: ['Cluster'],
    summary: 'Get list of ceph users',
    description: '\n        Get list of ceph users and its associated data\n        ',
  })
  .output(type({}))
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
    type({
      'capabilities?': type(
        type({
          cap: type('string').describe('Capability to add; eg. allow *'),
          entity: type('string').describe('Entity to add'),
        }),
      )
        .array()
        .describe('List of capabilities to add to user_entity'),
      'import_data?': 'string',
      'user_entity?': type('string').describe('Entity to add'),
    }),
  )
  .output(type({}))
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
    type({
      'capabilities?': type(
        type({
          cap: type('string').describe('Capability to edit; eg. allow *'),
          entity: type('string').describe('Entity to edit'),
        }),
      )
        .array()
        .describe('List of updated capabilities to user_entity'),
      'user_entity?': type('string').describe('Entity to edit'),
    }),
  )
  .output(type({}))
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
  .input(type({ entities: type('string[]').describe('List of entities to export') }))
  .output(type({}))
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
  .input(type({ user_entities: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConf = os
  .route({ method: 'GET', path: '/api/cluster_conf', tags: ['ClusterConfiguration'] })
  .output(type({}))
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
    type({
      'force_update?': type('boolean').describe('Force update the config option'),
      name: type('string').describe('Config option name'),
      value: type(
        type({
          section: type('string').describe('Section/Client where config needs to be updated'),
          value: type('string').describe('Value of the config option'),
        }),
      )
        .array()
        .describe('Section and Value of the config option'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClusterConf = os
  .route({
    method: 'PUT',
    path: '/api/cluster_conf',
    tags: ['ClusterConfiguration'],
    successDescription: 'Resource updated.',
  })
  .input(type({ options: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConfFilter = os
  .route({
    method: 'GET',
    path: '/api/cluster_conf/filter',
    tags: ['ClusterConfiguration'],
    summary: 'Get Cluster Configuration by name',
  })
  .input(
    type({
      'names?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type(
      type({
        'can_update_at_runtime?': type('boolean').describe('Check if can update at runtime'),
        'daemon_default?': type('string').describe('Daemon specific default value'),
        'default?': type('string').describe('Default value for the config option'),
        'desc?': type('string').describe('Description of the configuration'),
        'enum_values?': type('string[]').describe('List of enums allowed'),
        'flags?': type('string[]').describe('List of flags associated'),
        'level?': type('string').describe('Config option level'),
        'long_desc?': type('string').describe('Elaborated description'),
        'max?': type('string').describe('Maximum value'),
        'min?': type('string').describe('Minimum value'),
        'name?': type('string').describe('Name of the config option'),
        'see_also?': type('string[]').describe('Related config options'),
        'services?': type('string[]').describe('Services associated with the config option'),
        'tags?': type('string[]').describe('Tags associated with the cluster'),
        'type?': type('string').describe('Config option type'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClusterConfName = os
  .route({ method: 'GET', path: '/api/cluster_conf/{name}', tags: ['ClusterConfiguration'] })
  .input(type({ name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiClusterConfName = os
  .route({
    method: 'DELETE',
    path: '/api/cluster_conf/{name}',
    tags: ['ClusterConfiguration'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ name: type('string'), section: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCrushRule = os
  .route({
    method: 'GET',
    path: '/api/crush_rule',
    tags: ['CrushRule'],
    summary: 'List Crush Rule Configuration',
  })
  .output(
    type({
      max_size: type('number.integer').describe('Maximum size of Rule'),
      min_size: type('number.integer').describe('Minimum size of Rule'),
      rule_id: type('number.integer').describe('Rule ID'),
      rule_name: type('string').describe('Rule Name'),
      ruleset: type('number.integer').describe('RuleSet related to the rule'),
      steps: type(type({})).array().describe('Steps included in the rule'),
      type: type('number.integer').describe('Type of Rule'),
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
    type({
      'device_class?': 'string',
      failure_domain: 'string',
      name: 'string',
      'pool_type?': 'string',
      'profile?': 'string',
      'root?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCrushRuleName = os
  .route({ method: 'GET', path: '/api/crush_rule/{name}', tags: ['CrushRule'] })
  .input(type({ name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCrushRuleName = os
  .route({
    method: 'DELETE',
    path: '/api/crush_rule/{name}',
    tags: ['CrushRule'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ name: type('string') }))
  .output(type({}))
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
    type({
      'daemon_types?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDaemonDaemonName = os
  .route({
    method: 'PUT',
    path: '/api/daemon/{daemon_name}',
    tags: ['Daemon'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      daemon_name: type('string'),
      'action?': type('string'),
      'container_image?': type('string'),
      'force?': type('boolean').describe(
        'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiErasureCodeProfile = os
  .route({
    method: 'GET',
    path: '/api/erasure_code_profile',
    tags: ['ErasureCodeProfile'],
    summary: 'List Erasure Code Profile Information',
  })
  .output(
    type(
      type({
        'crush-failure-domain?': type('string').describe(''),
        'k?': type('number.integer').describe('Number of data chunks'),
        'm?': type('number.integer').describe('Number of coding chunks'),
        'name?': type('string').describe('Name of the profile'),
        'plugin?': type('string').describe('Plugin Info'),
        'technique?': type('string').describe(''),
      }),
    ).array(),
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
  .input(type({ name: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiErasureCodeProfileName = os
  .route({ method: 'GET', path: '/api/erasure_code_profile/{name}', tags: ['ErasureCodeProfile'] })
  .input(type({ name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiErasureCodeProfileName = os
  .route({
    method: 'DELETE',
    path: '/api/erasure_code_profile/{name}',
    tags: ['ErasureCodeProfile'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeatureToggles = os
  .route({
    method: 'GET',
    path: '/api/feature_toggles',
    tags: ['FeatureTogglesEndpoint'],
    summary: 'Get List Of Features',
  })
  .output(
    type({
      cephfs: type('boolean').describe(''),
      iscsi: type('boolean').describe(''),
      mirroring: type('boolean').describe(''),
      nfs: type('boolean').describe(''),
      rbd: type('boolean').describe(''),
      rgw: type('boolean').describe(''),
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
  .output(type({}))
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
    type({
      'api_key?': 'string',
      description: 'string',
      project: 'string',
      subject: 'string',
      tracker: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeedbackApiKey = os
  .route({
    method: 'GET',
    path: '/api/feedback/api_key',
    tags: ['Report'],
    description: '\n        Returns Ceph tracker API key.\n        ',
  })
  .output(type({}))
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
  .input(type({ api_key: 'string' }))
  .output(type({}))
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
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGrafanaDashboards = os
  .route({
    method: 'POST',
    path: '/api/grafana/dashboards',
    tags: ['Grafana'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrafanaUrl = os
  .route({
    method: 'GET',
    path: '/api/grafana/url',
    tags: ['Grafana'],
    summary: 'List Grafana URL Instance',
  })
  .output(type({ instance: type('string').describe('grafana instance') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrafanaValidationParams = os
  .route({ method: 'GET', path: '/api/grafana/validation/{params}', tags: ['Grafana'] })
  .input(type({ params: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareCompression = os
  .route({
    method: 'GET',
    path: '/api/hardware/compression',
    tags: ['Hardware'],
    summary: 'Retrieve cluster-wide FCM hardware compression statistics',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareHosts = os
  .route({
    method: 'GET',
    path: '/api/hardware/hosts',
    tags: ['Hardware'],
    summary: 'List the hardware of all hosts with node-proxy data, paginated.',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'compression?': type({
          compression_ratio: type('number').describe('Logical / physical bytes used'),
          efficiency_percent: type('number').describe('Space saved, in percent'),
          fcm_drive_count: type('number.integer').describe('Number of FCM drives'),
          log_util_percent: type('number').describe('Logical space used, in percent'),
          phy_util_percent: type('number').describe('Physical space used, in percent'),
          savings_bytes: type('number.integer').describe('Logical minus physical bytes used'),
        }).describe(
          'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
        ),
        'firmware?': type(type({})).array().describe('Installed firmware: name -> version'),
        'health?': type('string').describe('Worst health of the categories that have components'),
        'hostname?': type('string').describe('Host name'),
        'sn?': type('string').describe('Serial number'),
        'status?': type({
          fans: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('fans components'),
          memory: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('memory components'),
          network: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('network components'),
          power: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('power components'),
          processors: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('processors components'),
          storage: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('storage components'),
          temperatures: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('temperatures components'),
        }).describe('Hardware per category'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHardwareHostsHostname = os
  .route({
    method: 'GET',
    path: '/api/hardware/hosts/{hostname}',
    tags: ['Hardware'],
    summary: 'Get the hardware of a single host, with per-component data for all categories.',
  })
  .input(type({ hostname: type('string') }))
  .output(
    type({
      compression: type({
        compression_ratio: type('number').describe('Logical / physical bytes used'),
        efficiency_percent: type('number').describe('Space saved, in percent'),
        fcm_drive_count: type('number.integer').describe('Number of FCM drives'),
        log_util_percent: type('number').describe('Logical space used, in percent'),
        phy_util_percent: type('number').describe('Physical space used, in percent'),
        savings_bytes: type('number.integer').describe('Logical minus physical bytes used'),
      }).describe(
        'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
      ),
      firmware: type(type({})).array().describe('Installed firmware: name -> version'),
      health: type('string').describe('Worst health of the categories that have components'),
      hostname: type('string').describe('Host name'),
      sn: type('string').describe('Serial number'),
      status: type({
        fans: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('fans components'),
        memory: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('memory components'),
        network: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('network components'),
        power: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('power components'),
        processors: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('processors components'),
        storage: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('storage components'),
        temperatures: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('temperatures components'),
      }).describe('Hardware per category'),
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
    type({
      'categories?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'hostname?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthFull = os
  .route({
    method: 'GET',
    path: '/api/health/full',
    tags: ['Health'],
    summary: "Get Cluster's detailed health report",
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetClusterCapacity = os
  .route({ method: 'GET', path: '/api/health/get_cluster_capacity', tags: ['Health'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetClusterFsid = os
  .route({ method: 'GET', path: '/api/health/get_cluster_fsid', tags: ['Health'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthGetTelemetryStatus = os
  .route({ method: 'GET', path: '/api/health/get_telemetry_status', tags: ['Health'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthMinimal = os
  .route({
    method: 'GET',
    path: '/api/health/minimal',
    tags: ['Health'],
    summary: "Get Cluster's health report with lesser details",
  })
  .output(
    type({
      client_perf: type({
        read_bytes_sec: type('number.integer').describe(''),
        read_op_per_sec: type('number.integer').describe(''),
        recovering_bytes_per_sec: type('number.integer').describe(''),
        write_bytes_sec: type('number.integer').describe(''),
        write_op_per_sec: type('number.integer').describe(''),
      }).describe(''),
      df: type({
        stats: type({
          total_avail_bytes: type('number.integer').describe(''),
          total_bytes: type('number.integer').describe(''),
          total_used_raw_bytes: type('number.integer').describe(''),
        }).describe(''),
      }).describe(''),
      fs_map: type({
        filesystems: type(
          type({
            mdsmap: type({
              balancer: type('string').describe(''),
              btime: type('string').describe(''),
              compat: type({
                compat: type('string').describe(''),
                incompat: type('string').describe(''),
                ro_compat: type('string').describe(''),
              }).describe(''),
              created: type('string').describe(''),
              damaged: type('number.integer[]').describe(''),
              data_pools: type('number.integer[]').describe(''),
              enabled: type('boolean').describe(''),
              epoch: type('number.integer').describe(''),
              ever_allowed_features: type('number.integer').describe(''),
              explicitly_allowed_features: type('number.integer').describe(''),
              failed: type('number.integer[]').describe(''),
              flags: type('number.integer').describe(''),
              fs_name: type('string').describe(''),
              in: type('number.integer[]').describe(''),
              info: type('string').describe(''),
              last_failure: type('number.integer').describe(''),
              last_failure_osd_epoch: type('number.integer').describe(''),
              max_file_size: type('number.integer').describe(''),
              max_mds: type('number.integer').describe(''),
              metadata_pool: type('number.integer').describe(''),
              modified: type('string').describe(''),
              required_client_features: type('string').describe(''),
              root: type('number.integer').describe(''),
              session_autoclose: type('number.integer').describe(''),
              session_timeout: type('number.integer').describe(''),
              standby_count_wanted: type('number.integer').describe(''),
              stopped: type('number.integer[]').describe(''),
              tableserver: type('number.integer').describe(''),
              up: type('string').describe(''),
            }).describe(''),
            standbys: type('string').describe(''),
          }),
        )
          .array()
          .describe(''),
      }).describe(''),
      health: type({
        checks: type('string').describe(''),
        mutes: type('string').describe(''),
        status: type('string').describe(''),
      }).describe(''),
      hosts: type('number.integer').describe(''),
      iscsi_daemons: type({
        down: type('number.integer').describe(''),
        up: type('number.integer').describe(''),
      }).describe(''),
      mgr_map: type({
        active_name: type('string').describe(''),
        standbys: type('string').describe(''),
      }).describe(''),
      mon_status: type({
        monmap: type({ mons: type('string').describe('') }).describe(''),
        quorum: type('number.integer[]').describe(''),
      }).describe(''),
      osd_map: type({
        osds: type(
          type({
            in: type('number.integer').describe(''),
            up: type('number.integer').describe(''),
          }),
        )
          .array()
          .describe(''),
      }).describe(''),
      pg_info: type({
        object_stats: type({
          num_object_copies: type('number.integer').describe(''),
          num_objects: type('number.integer').describe(''),
          num_objects_degraded: type('number.integer').describe(''),
          num_objects_misplaced: type('number.integer').describe(''),
          num_objects_unfound: type('number.integer').describe(''),
        }).describe(''),
        pgs_per_osd: type('number.integer').describe(''),
        statuses: type('string').describe(''),
      }).describe(''),
      pools: type('string').describe(''),
      rgw: type('number.integer').describe(''),
      scrub_status: type('string').describe(''),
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
    type({
      fsid: type('string').describe('Cluster filesystem ID'),
      fsmap: type({
        num_active: type('number.integer').describe('Number of active mds'),
        num_standbys: type('number.integer').describe('Standby MDS count'),
      }).describe('Filesystem map details'),
      health: type({
        checks: type({
          '<check_name>': type({
            muted: type('boolean').describe('Whether the check is muted'),
            severity: type('string').describe('Health severity level'),
            summary: type({
              count: type('number.integer').describe('Occurrence count'),
              message: type('string').describe('Human-readable summary'),
            }).describe('Summary details'),
          }).describe('Individual health check object'),
        }).describe('Health checks keyed by name'),
        mutes: type('string[]').describe('List of muted check names'),
        status: type('string').describe('Overall health status'),
      }).describe('Cluster health overview'),
      mgrmap: type({
        num_active: type('number.integer').describe('Number of active managers'),
        num_standbys: type('number.integer').describe('Standby manager count'),
      }).describe('Manager map details'),
      monmap: type({
        num_mons: type('number.integer').describe('Number of monitors'),
        quorum: type('number.integer[]').describe('List of monitors in quorum'),
      }).describe('Monitor map details'),
      num_hosts: type('number.integer').describe('Count of hosts'),
      num_hosts_available: type('number.integer').describe('Count of available hosts'),
      num_iscsi_gateways: type({
        down: type('number.integer').describe('Count of iSCSI gateways not running'),
        up: type('number.integer').describe('Count of iSCSI gateways running'),
      }).describe('Iscsi gateways status'),
      num_rgw_gateways: type('number.integer').describe('Count of RGW gateway daemons running'),
      osdmap: type({
        in: type('number.integer').describe('Number of OSDs in'),
        num_osds: type('number.integer').describe('Total OSD count'),
        up: type('number.integer').describe('Number of OSDs up'),
      }).describe('OSD map details'),
      pgmap: type({
        bytes_total: type('number.integer').describe('Total capacity in bytes'),
        bytes_used: type('number.integer').describe('Used capacity in bytes'),
        num_pgs: type('number.integer').describe('Total PG count'),
        num_pools: type('number.integer').describe('Number of pools'),
        pgs_by_state: type(
          type({
            count: type('number.integer').describe('Count of PGs in this state'),
            state_name: type('string').describe('Placement group state'),
          }),
        )
          .array()
          .describe('List of PG counts by state'),
        recovering_bytes_per_sec: type('number.integer').describe('Total recovery in bytes'),
      }).describe('Placement group map details'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHost = os
  .route({ method: 'GET', path: '/api/host', tags: ['Host'], summary: 'List Host Specifications' })
  .input(
    type({
      'sources?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'facts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
      'include_service_instances?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      addr: type('string').describe('Host address'),
      ceph_version: type('string').describe('Ceph version'),
      hostname: type('string').describe('Hostname'),
      labels: type('string[]').describe('Labels related to the host'),
      service_instances: type(
        type({
          count: type('number.integer').describe('Number of instances of the service'),
          type: type('string').describe('type of service'),
        }),
      )
        .array()
        .describe('Service instances related to the host'),
      service_type: type('string').describe(''),
      services: type(
        type({
          id: type('string').describe('Service Id'),
          type: type('string').describe('type of service'),
        }),
      )
        .array()
        .describe('Services related to the host'),
      sources: type({
        ceph: type('boolean').describe(''),
        orchestrator: type('boolean').describe(''),
      }).describe('Host Sources'),
      status: type('string').describe(''),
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
    type({
      'addr?': type('string').describe('Network Address'),
      hostname: type('string').describe('Hostname'),
      'labels?': type('string[]').describe('Host Labels'),
      'status?': type('string').describe('Host Status'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostname = os
  .route({
    method: 'GET',
    path: '/api/host/{hostname}',
    tags: ['Host'],
    description:
      '\n        Get the specified host.\n        :raises: cherrypy.HTTPError: If host not found.\n        ',
  })
  .input(type({ hostname: type('string') }))
  .output(type({}))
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
    type({
      hostname: type('string'),
      'drain?': type('boolean').describe('Drain Host'),
      'force?': type('boolean').describe('Force Enter Maintenance'),
      'labels?': type('string[]').describe('Host Labels'),
      'maintenance?': type('boolean').describe('Enter/Exit Maintenance'),
      'update_labels?': type('boolean').describe('Update Labels'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiHostHostname = os
  .route({
    method: 'DELETE',
    path: '/api/host/{hostname}',
    tags: ['Host'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ hostname: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameDaemons = os
  .route({ method: 'GET', path: '/api/host/{hostname}/daemons', tags: ['Host'] })
  .input(type({ hostname: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameDevices = os
  .route({ method: 'GET', path: '/api/host/{hostname}/devices', tags: ['Host'] })
  .input(type({ hostname: type('string') }))
  .output(type({}))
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
  .input(type({ hostname: type('string'), device: type('string'), duration: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameInventory = os
  .route({
    method: 'GET',
    path: '/api/host/{hostname}/inventory',
    tags: ['Host'],
    summary: 'Get inventory of a host',
  })
  .input(
    type({
      hostname: type('string'),
      'refresh?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type({
      addr: type('string').describe('Host address'),
      devices: type(
        type({
          available: type('boolean').describe('If the device can be provisioned to an OSD'),
          device_id: type('string').describe("Device's udev ID"),
          human_readable_type: type('string').describe('Device type. ssd or hdd'),
          lsm_data: type({
            errors: type('string[]').describe(''),
            health: type('string').describe(''),
            ledSupport: type({
              FAILstatus: type('string').describe(''),
              FAILsupport: type('string').describe(''),
              IDENTstatus: type('string').describe(''),
              IDENTsupport: type('string').describe(''),
            }).describe(''),
            linkSpeed: type('string').describe(''),
            mediaType: type('string').describe(''),
            rpm: type('string').describe(''),
            serialNum: type('string').describe(''),
            transport: type('string').describe(''),
          }).describe(''),
          lvs: type(
            type({
              block_uuid: type('string').describe(''),
              cluster_fsid: type('string').describe(''),
              cluster_name: type('string').describe(''),
              name: type('string').describe(''),
              osd_fsid: type('string').describe(''),
              osd_id: type('string').describe(''),
              osdspec_affinity: type('string').describe(''),
              type: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
          osd_ids: type('number.integer[]').describe('Device OSD IDs'),
          path: type('string').describe('Device path'),
          rejected_reasons: type('string[]').describe(''),
          sys_api: type({
            human_readable_size: type('string').describe(''),
            locked: type('number.integer').describe(''),
            model: type('string').describe(''),
            nr_requests: type('string').describe(''),
            partitions: type({
              partition_name: type({
                holders: type('string[]').describe(''),
                human_readable_size: type('string').describe(''),
                sectors: type('string').describe(''),
                sectorsize: type('number.integer').describe(''),
                size: type('number.integer').describe(''),
                start: type('string').describe(''),
              }).describe(''),
            }).describe(''),
            path: type('string').describe(''),
            removable: type('string').describe(''),
            rev: type('string').describe(''),
            ro: type('string').describe(''),
            rotational: type('string').describe(''),
            sas_address: type('string').describe(''),
            sas_device_handle: type('string').describe(''),
            scheduler_mode: type('string').describe(''),
            sectors: type('number.integer').describe(''),
            sectorsize: type('string').describe(''),
            size: type('number.integer').describe(''),
            support_discard: type('string').describe(''),
            vendor: type('string').describe(''),
          }).describe(''),
        }),
      )
        .array()
        .describe('Host devices'),
      labels: type('string[]').describe('Host labels'),
      name: type('string').describe('Hostname'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHostHostnameSmart = os
  .route({ method: 'GET', path: '/api/host/{hostname}/smart', tags: ['Host'] })
  .input(type({ hostname: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiDiscoveryauth = os
  .route({
    method: 'GET',
    path: '/api/iscsi/discoveryauth',
    tags: ['Iscsi'],
    summary: 'Get Iscsi discoveryauth Details',
  })
  .output(
    type(
      type({
        'mutual_password?': type('string').describe(''),
        'mutual_user?': type('string').describe(''),
        'password?': type('string').describe('password'),
        'user?': type('string').describe('username'),
      }),
    ).array(),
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
    type({
      user: type('string'),
      password: type('string'),
      mutual_user: type('string'),
      mutual_password: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiTarget = os
  .route({ method: 'GET', path: '/api/iscsi/target', tags: ['IscsiTarget'] })
  .output(type({}))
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
    type({
      'acl_enabled?': 'string',
      'auth?': 'string',
      'clients?': 'string',
      'disks?': 'string',
      'groups?': 'string',
      'portals?': 'string',
      'target_controls?': 'string',
      'target_iqn?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIscsiTargetTargetIqn = os
  .route({ method: 'GET', path: '/api/iscsi/target/{target_iqn}', tags: ['IscsiTarget'] })
  .input(type({ target_iqn: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiIscsiTargetTargetIqn = os
  .route({
    method: 'PUT',
    path: '/api/iscsi/target/{target_iqn}',
    tags: ['IscsiTarget'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      target_iqn: type('string'),
      'acl_enabled?': type('string'),
      'auth?': type('string'),
      'clients?': type('string'),
      'disks?': type('string'),
      'groups?': type('string'),
      'new_target_iqn?': type('string'),
      'portals?': type('string'),
      'target_controls?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiIscsiTargetTargetIqn = os
  .route({
    method: 'DELETE',
    path: '/api/iscsi/target/{target_iqn}',
    tags: ['IscsiTarget'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ target_iqn: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogsAll = os
  .route({
    method: 'GET',
    path: '/api/logs/all',
    tags: ['Logs'],
    summary: 'Display Logs Configuration',
  })
  .output(
    type({
      audit_log: type(
        type({
          addrs: type({
            addrvec: type(
              type({
                addr: type('string').describe('IP Address'),
                nonce: type('number.integer').describe(''),
                type: type('string').describe(''),
              }),
            )
              .array()
              .describe(''),
          }).describe(''),
          channel: type('string').describe(''),
          message: type('string').describe(''),
          name: type('string').describe(''),
          priority: type('string').describe(''),
          rank: type('string').describe(''),
          seq: type('number.integer').describe(''),
          stamp: type('string').describe(''),
        }),
      )
        .array()
        .describe('Audit log'),
      clog: type('string[]').describe(''),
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
  .input(type({ name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiLabels = os
  .route({
    method: 'GET',
    path: '/api/loki/labels',
    tags: ['Loki'],
    description:
      '\n        List known label names within a time span.\n\n        Accepts Loki query params: start, end, since, query.\n        ',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiQuery = os
  .route({
    method: 'GET',
    path: '/api/loki/query',
    tags: ['Loki'],
    description:
      '\n        Instant query against Loki.\n\n        Evaluates a LogQL query at a single point in time. Intended for metric\n        queries such as rate() or count_over_time(). Accepts Loki query params:\n        query, limit, time, direction.\n        ',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLokiQueryRange = os
  .route({
    method: 'GET',
    path: '/api/loki/query_range',
    tags: ['Loki'],
    description:
      '\n        Range query against Loki.\n\n        Queries logs or metrics over a time range. Accepts Loki query params:\n        query, limit, start, end, since, step, interval, direction.\n        ',
  })
  .output(type({}))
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
    type(
      type({
        'always_on?': type('boolean').describe('Is it an always on module?'),
        'enabled?': type('boolean').describe('Is Module Enabled'),
        'name?': type('string').describe('Module Name'),
        'options?': type({
          Option_name: type({
            default_value: type('number.integer').describe('Default value for the option'),
            desc: type('string').describe('Description of the option'),
            enum_allowed: type('string[]').describe(''),
            flags: type('number.integer').describe('List of flags associated'),
            level: type('string').describe('Option level'),
            long_desc: type('string').describe('Elaborated description'),
            max: type('string').describe('Maximum value'),
            min: type('string').describe('Minimum value'),
            name: type('string').describe('Name of the option'),
            see_also: type('string[]').describe('Related options'),
            tags: type('string[]').describe('Tags associated with the option'),
            type: type('string').describe('Type of the option'),
          }).describe('Options'),
        }).describe('Module Options'),
      }),
    ).array(),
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
  .input(type({ module_name: type('string') }))
  .output(type({}))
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
  .input(type({ module_name: type('string'), config: type('string') }))
  .output(type({}))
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
  .input(type({ module_name: type('string') }))
  .output(type({}))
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
    type({
      module_name: type('string'),
      'force?': type('boolean').describe(
        'Force enablement when not all mgr daemons support the module',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMgrModuleModuleNameOptions = os
  .route({
    method: 'GET',
    path: '/api/mgr/module/{module_name}/options',
    tags: ['MgrModule'],
    description:
      '\n        Get the module options of the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :return: The module options as list of dicts.\n        :rtype: list\n        ',
  })
  .input(type({ module_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonitor = os
  .route({ method: 'GET', path: '/api/monitor', tags: ['Monitor'], summary: 'Get Monitor Details' })
  .output(
    type({
      in_quorum: type(
        type({
          addr: type('string').describe(''),
          name: type('string').describe(''),
          priority: type('number.integer').describe(''),
          public_addr: type('string').describe(''),
          public_addrs: type({
            addrvec: type(
              type({
                addr: type('string').describe(''),
                nonce: type('number.integer').describe(''),
                type: type('string').describe(''),
              }),
            )
              .array()
              .describe(''),
          }).describe(''),
          rank: type('number.integer').describe(''),
          stats: type({ num_sessions: type('number.integer[]').describe('') }).describe(''),
          weight: type('number.integer').describe(''),
        }),
      )
        .array()
        .describe(''),
      mon_status: type({
        election_epoch: type('number.integer').describe(''),
        extra_probe_peers: type('string[]').describe(''),
        feature_map: type({
          client: type(
            type({
              features: type('string').describe(''),
              num: type('number.integer').describe(''),
              release: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
          mds: type(
            type({
              features: type('string').describe(''),
              num: type('number.integer').describe(''),
              release: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
          mgr: type(
            type({
              features: type('string').describe(''),
              num: type('number.integer').describe(''),
              release: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
          mon: type(
            type({
              features: type('string').describe(''),
              num: type('number.integer').describe(''),
              release: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
        }).describe(''),
        features: type({
          quorum_con: type('string').describe(''),
          quorum_mon: type('string[]').describe(''),
          required_con: type('string').describe(''),
          required_mon: type('number.integer[]').describe(''),
        }).describe(''),
        monmap: type({
          created: type('string').describe(''),
          epoch: type('number.integer').describe(''),
          features: type({
            optional: type('string[]').describe(''),
            persistent: type('string[]').describe(''),
          }).describe(''),
          fsid: type('string').describe(''),
          min_mon_release: type('number.integer').describe(''),
          min_mon_release_name: type('string').describe(''),
          modified: type('string').describe(''),
          mons: type(
            type({
              addr: type('string').describe(''),
              name: type('string').describe(''),
              priority: type('number.integer').describe(''),
              public_addr: type('string').describe(''),
              public_addrs: type({
                addrvec: type(
                  type({
                    addr: type('string').describe(''),
                    nonce: type('number.integer').describe(''),
                    type: type('string').describe(''),
                  }),
                )
                  .array()
                  .describe(''),
              }).describe(''),
              rank: type('number.integer').describe(''),
              stats: type({ num_sessions: type('number.integer[]').describe('') }).describe(''),
              weight: type('number.integer').describe(''),
            }),
          )
            .array()
            .describe(''),
        }).describe(''),
        name: type('string').describe(''),
        outside_quorum: type('string[]').describe(''),
        quorum: type('number.integer[]').describe(''),
        quorum_age: type('number.integer').describe(''),
        rank: type('number.integer').describe(''),
        state: type('string').describe(''),
        sync_provider: type('string[]').describe(''),
      }).describe(''),
      out_quorum: type('number.integer[]').describe(''),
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
  .input(type({ expires: 'string', message: 'string', severity: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMotdClear = os
  .route({
    method: 'DELETE',
    path: '/api/motd/clear',
    tags: ['Motd'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .output(type({}))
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
    type({
      cluster_alias: 'string',
      'hub_url?': 'string',
      'password?': 'string',
      'ssl_certificate?': 'string',
      'ssl_verify?': 'boolean',
      'ttl?': 'string',
      url: 'string',
      username: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterCheckTokenStatus = os
  .route({ method: 'GET', path: '/api/multi-cluster/check_token_status', tags: ['Multi-cluster'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMultiClusterDeleteClusterClusterNameClusterUser = os
  .route({
    method: 'DELETE',
    path: '/api/multi-cluster/delete_cluster/{cluster_name}/{cluster_user}',
    tags: ['Multi-cluster'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ cluster_name: type('string'), cluster_user: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterEditCluster = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/edit_cluster',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      cluster_alias: 'string',
      name: 'string',
      'ssl_certificate?': 'string',
      url: 'string',
      username: 'string',
      'verify?': 'boolean',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterGetConfig = os
  .route({ method: 'GET', path: '/api/multi-cluster/get_config', tags: ['Multi-cluster'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterGetPrometheusApiUrl = os
  .route({
    method: 'GET',
    path: '/api/multi-cluster/get_prometheus_api_url',
    tags: ['Multi-cluster'],
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterReconnectCluster = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/reconnect_cluster',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      'cluster_token?': 'string',
      'password?': 'string',
      'ssl_certificate?': 'string',
      'ssl_verify?': 'boolean',
      'ttl?': 'string',
      url: 'string',
      'username?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMultiClusterSecurityConfig = os
  .route({ method: 'GET', path: '/api/multi-cluster/security_config', tags: ['Multi-cluster'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMultiClusterSetConfig = os
  .route({
    method: 'PUT',
    path: '/api/multi-cluster/set_config',
    tags: ['Multi-cluster'],
    successDescription: 'Resource updated.',
  })
  .input(type({ config: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaCluster = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/cluster',
    tags: ['NFS-Ganesha'],
    summary: 'List NFS-Ganesha clusters',
  })
  .input(
    type({
      'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        'backend?': type(
          type({
            hostname: type('string').describe('Backend hostname'),
            ip: type('string').describe('Backend IP address'),
            'port?': type('number.integer').describe('Backend port'),
            'status?': type('string').describe('Backend daemon status'),
          }),
        )
          .array()
          .describe('List of NFS backend daemons'),
        'deployment_type?': type('string').describe(
          'Deployment type (standalone, active-active, or active-passive)',
        ),
        'enable_nfsv3?': type('boolean').describe('Whether NFSv3 is enabled for the cluster'),
        'enable_rdma?': type('boolean').describe(
          'Whether RDMA transport is enabled for the cluster',
        ),
        'error?': type('string').describe('Error encountered while fetching the cluster info'),
        'ingress_mode?': type('string').describe('Ingress mode'),
        'monitor_port?': type('number.integer').describe('Monitor port'),
        'name?': type('string').describe('Cluster identifier'),
        'placement?': type({
          'count?': type('number.integer').describe('Number of daemons'),
          'hosts?': type('string[]').describe('List of hosts'),
          'label?': type('string').describe('Host label'),
        }).describe('Orchestrator placement specification'),
        'port?': type('number.integer').describe('Ingress port'),
        'virtual_ip?': type('string').describe('Virtual IP address'),
      }),
    ).array(),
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
    type({
      'bind_addrs?': type(type({})).array().describe('Host to IP bind address mappings'),
      cluster_id: type('string').describe('Cluster identifier'),
      'enable_nfsv3?': type('boolean').describe('Enable NFSv3 protocol'),
      'enable_rdma?': type('boolean').describe('Enable NFS over RDMA'),
      'ingress?': type('boolean').describe('Enable ingress'),
      'ingress_mode?': type('string').describe(
        'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
      ),
      'ingress_placement?': type('string').describe('Ingress placement spec'),
      'monitoring_addrs?': type(type({}))
        .array()
        .describe('Host to IP monitoring address mappings'),
      'monitoring_port?': type('number.integer').describe('Monitoring port'),
      'networks?': type('string[]').describe('Public networks'),
      'placement?': type('string').describe(
        'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
      ),
      'port?': type('number.integer').describe('Port to use'),
      'rdma_port?': type('number.integer').describe('RDMA port'),
      'virtual_ip?': type('string').describe('Virtual IP for ingress'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaClusterClusterId = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/cluster/{cluster_id}',
    tags: ['NFS-Ganesha'],
    summary: 'Get a single NFS-Ganesha cluster',
  })
  .input(type({ cluster_id: type('string') }))
  .output(
    type({
      backend: type(
        type({
          hostname: type('string').describe('Backend hostname'),
          ip: type('string').describe('Backend IP address'),
          'port?': type('number.integer').describe('Backend port'),
          'status?': type('string').describe('Backend daemon status'),
        }),
      )
        .array()
        .describe('List of NFS backend daemons'),
      'deployment_type?': type('string').describe(
        'Deployment type (standalone, active-active, or active-passive)',
      ),
      'enable_nfsv3?': type('boolean').describe('Whether NFSv3 is enabled for the cluster'),
      'enable_rdma?': type('boolean').describe('Whether RDMA transport is enabled for the cluster'),
      'error?': type('string').describe('Error encountered while fetching the cluster info'),
      'ingress_mode?': type('string').describe('Ingress mode'),
      'monitor_port?': type('number.integer').describe('Monitor port'),
      name: type('string').describe('Cluster identifier'),
      placement: type({
        'count?': type('number.integer').describe('Number of daemons'),
        'hosts?': type('string[]').describe('List of hosts'),
        'label?': type('string').describe('Host label'),
      }).describe('Orchestrator placement specification'),
      'port?': type('number.integer').describe('Ingress port'),
      'virtual_ip?': type('string').describe('Virtual IP address'),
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
  .input(type({ cluster_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNfsGaneshaExport = os
  .route({
    method: 'GET',
    path: '/api/nfs-ganesha/export',
    tags: ['NFS-Ganesha'],
    summary: 'List all or cluster specific NFS-Ganesha exports',
  })
  .input(
    type({
      'cluster_id?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type(
      type({
        'access_type?': type('string').describe('Export access type'),
        'clients?': type(
          type({
            access_type: type('string').describe('Client access type'),
            addresses: type('string[]').describe('list of IP addresses'),
            squash: type('string').describe('Client squash policy'),
          }),
        )
          .array()
          .describe('List of client configurations'),
        'cluster_id?': type('string').describe('Cluster identifier'),
        'export_id?': type('number.integer').describe('Export ID'),
        'fsal?': type({
          'fs_name?': type('string').describe('CephFS filesystem name'),
          name: type('string').describe('name of FSAL'),
          'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
          'user_id?': type('string').describe('User id'),
        }).describe('FSAL configuration'),
        'path?': type('string').describe('Export path'),
        'protocols?': type('number.integer[]').describe('List of protocol types'),
        'pseudo?': type('string').describe('Pseudo FS path'),
        'security_label?': type('string').describe('Security label'),
        'squash?': type('string').describe('Export squash policy'),
        'transports?': type('string[]').describe('List of transport types'),
      }),
    ).array(),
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
    type({
      access_type: type('string').describe('Export access type'),
      clients: type(
        type({
          access_type: type('string').describe('Client access type'),
          addresses: type('string[]').describe('list of IP addresses'),
          squash: type('string').describe('Client squash policy'),
        }),
      )
        .array()
        .describe('List of client configurations'),
      cluster_id: type('string').describe('Cluster identifier'),
      fsal: type({
        'fs_name?': type('string').describe('CephFS filesystem name'),
        name: type('string').describe('name of FSAL'),
        'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
      }).describe('FSAL configuration'),
      path: type('string').describe('Export path'),
      protocols: type('number.integer[]').describe('List of protocol types'),
      pseudo: type('string').describe('Pseudo FS path'),
      security_label: type('string').describe('Security label'),
      squash: type('string').describe('Export squash policy'),
      transports: type('string[]').describe('List of transport types'),
    }),
  )
  .output(
    type({
      access_type: type('string').describe('Export access type'),
      clients: type(
        type({
          access_type: type('string').describe('Client access type'),
          addresses: type('string[]').describe('list of IP addresses'),
          squash: type('string').describe('Client squash policy'),
        }),
      )
        .array()
        .describe('List of client configurations'),
      cluster_id: type('string').describe('Cluster identifier'),
      export_id: type('number.integer').describe('Export ID'),
      fsal: type({
        'fs_name?': type('string').describe('CephFS filesystem name'),
        name: type('string').describe('name of FSAL'),
        'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
        'user_id?': type('string').describe('User id'),
      }).describe('FSAL configuration'),
      path: type('string').describe('Export path'),
      protocols: type('number.integer[]').describe('List of protocol types'),
      pseudo: type('string').describe('Pseudo FS path'),
      security_label: type('string').describe('Security label'),
      squash: type('string').describe('Export squash policy'),
      transports: type('string[]').describe('List of transport types'),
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
  .input(type({ cluster_id: type('string'), export_id: type('string') }))
  .output(
    type({
      access_type: type('string').describe('Export access type'),
      clients: type(
        type({
          access_type: type('string').describe('Client access type'),
          addresses: type('string[]').describe('list of IP addresses'),
          squash: type('string').describe('Client squash policy'),
        }),
      )
        .array()
        .describe('List of client configurations'),
      cluster_id: type('string').describe('Cluster identifier'),
      export_id: type('number.integer').describe('Export ID'),
      fsal: type({
        'fs_name?': type('string').describe('CephFS filesystem name'),
        name: type('string').describe('name of FSAL'),
        'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
        'user_id?': type('string').describe('User id'),
      }).describe('FSAL configuration'),
      path: type('string').describe('Export path'),
      protocols: type('number.integer[]').describe('List of protocol types'),
      pseudo: type('string').describe('Pseudo FS path'),
      security_label: type('string').describe('Security label'),
      squash: type('string').describe('Export squash policy'),
      transports: type('string[]').describe('List of transport types'),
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
    type({
      cluster_id: type('string'),
      export_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      access_type: type('string').describe('Export access type'),
      clients: type(
        type({
          access_type: type('string').describe('Client access type'),
          addresses: type('string[]').describe('list of IP addresses'),
          squash: type('string').describe('Client squash policy'),
        }),
      )
        .array()
        .describe('List of client configurations'),
      fsal: type({
        'fs_name?': type('string').describe('CephFS filesystem name'),
        name: type('string').describe('name of FSAL'),
        'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
      }).describe('FSAL configuration'),
      path: type('string').describe('Export path'),
      protocols: type('number.integer[]').describe('List of protocol types'),
      pseudo: type('string').describe('Pseudo FS path'),
      security_label: type('string').describe('Security label'),
      squash: type('string').describe('Export squash policy'),
      transports: type('string[]').describe('List of transport types'),
    }),
  )
  .output(
    type({
      access_type: type('string').describe('Export access type'),
      clients: type(
        type({
          access_type: type('string').describe('Client access type'),
          addresses: type('string[]').describe('list of IP addresses'),
          squash: type('string').describe('Client squash policy'),
        }),
      )
        .array()
        .describe('List of client configurations'),
      cluster_id: type('string').describe('Cluster identifier'),
      export_id: type('number.integer').describe('Export ID'),
      fsal: type({
        'fs_name?': type('string').describe('CephFS filesystem name'),
        name: type('string').describe('name of FSAL'),
        'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
        'user_id?': type('string').describe('User id'),
      }).describe('FSAL configuration'),
      path: type('string').describe('Export path'),
      protocols: type('number.integer[]').describe('List of protocol types'),
      pseudo: type('string').describe('Pseudo FS path'),
      security_label: type('string').describe('Security label'),
      squash: type('string').describe('Export squash policy'),
      transports: type('string[]').describe('List of transport types'),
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
    type({
      cluster_id: type('string'),
      export_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGateway = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get information about the NVMeoF gateway',
  })
  .input(
    type({
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayGroup = os
  .route({ method: 'GET', path: '/api/nvmeof/gateway/group', tags: ['NVMe-oF Gateway'] })
  .output(type({}))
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
    type({
      enabled: type('boolean').describe('Enable IO statistics collection'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayListenerInfoNqn = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/listener_info/{nqn}',
    tags: ['NVMe-oF Gateway'],
    summary: "Get NVMeoF gateway's listeners info",
  })
  .input(
    type({
      nqn: type('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayLogLevel = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/log_level',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF gateway log level information',
  })
  .input(
    type({
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      log_level: type('string').describe('Log level'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'nqn?': type('string').describe('NVMeoF subsystem NQN'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/stats',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF statistics for the gateway',
  })
  .input(
    type({
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayThreadStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/thread_stats',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get NVMeoF thread statistics for the gateway',
  })
  .input(
    type({
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofGatewayVersion = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/gateway/version',
    tags: ['NVMe-oF Gateway'],
    summary: 'Get the version of the NVMeoF gateway',
  })
  .input(
    type({
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSpdkLogLevel = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/spdk/log_level',
    tags: ['NVMe-oF SPDK'],
    summary: 'Get NVMeoF gateway spdk log levels',
  })
  .input(
    type({
      'all_log_flags?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      'extra_log_flags?': type('string[]').describe('Extra log flags'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'log_level?': type('string').describe('SPDK log level'),
      'print_level?': type('string').describe('SPDK print level'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      'extra_log_flags?': type('string[]').describe('Extra log flags'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystem = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem',
    tags: ['NVMe-oF Subsystem'],
    summary: 'List all NVMeoF subsystems',
  })
  .input(
    type({
      'nqn?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'serial_number?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      'dhchap_key?': type('string').describe('Subsystem DH-HMAC-CHAP key'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'max_namespaces?': type('number.integer').describe('Maximum number of namespaces'),
      'model_name?': type('string').describe('Subsystem model name'),
      'network_mask?': type('string[]').describe('Network mask to automatically create listeners'),
      'no_group_append?': type('boolean').describe('Do not append gateway group name to the NQN'),
      nqn: type('string').describe('NVMeoF subsystem NQN'),
      'port?': type('number.integer').describe('Port to use for the created listeners'),
      'secure_listeners?': type('boolean').describe(
        'Make all the auto-listeners for this subsystem secure',
      ),
      'serial_number?': type('string').describe('Subsystem serial number'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      'use_group_config_network_masks?': type('boolean').describe(
        "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqn = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}',
    tags: ['NVMe-oF Subsystem'],
    summary: 'Get information from a specific NVMeoF subsystem',
  })
  .input(
    type({
      nqn: type('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      dhchap_key: type('string').describe('Subsystem DH-HMAC-CHAP key'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnConnection = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/connection',
    tags: ['NVMe-oF Subsystem Connection'],
    summary: 'List all NVMeoF Subsystem Connections',
  })
  .input(
    type({
      nqn: type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnHost = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/host',
    tags: ['NVMe-oF Subsystem Host Allowlist'],
    summary: 'List all allowed hosts for an NVMeoF subsystem',
  })
  .input(
    type({
      nqn: type('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      'dhchap_controller_key?': type('string'),
      'dhchap_key?': type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
      'psk?': type('string'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      host_nqn: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'keep_connections?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      host_nqn: type('string'),
      dhchap_controller_key: type('string').describe('Host DH-HMAC-CHAP controller key'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      host_nqn: type('string'),
      dhchap_key: type('string').describe('Host DH-HMAC-CHAP key'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      host_nqn: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      host_nqn: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnListener = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/listener',
    tags: ['NVMe-oF Subsystem Listener'],
    summary: 'List all NVMeoF listeners',
  })
  .input(
    type({
      nqn: type('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      'adrfam?': type('number.integer').describe('NVMeoF address family (0 - IPv4, 1 - IPv6)'),
      'force?': type('boolean').describe('Allow contradiction in security with existing listeners'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      host_name: type('string').describe('NVMeoF hostname'),
      'secure?': type('boolean').describe('Use a secure channel'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      traddr: type('string').describe('NVMeoF transport address'),
      'trsvcid?': type('number.integer').describe('NVMeoF transport service port'),
      'verify_host_name?': type('boolean').describe(
        "Fail if the host name doesn't match the gateway's host name",
      ),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      host_name: type('string'),
      traddr: type('string'),
      trsvcid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'adrfam?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespace = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List all NVMeoF namespaces in a subsystem',
  })
  .input(
    type({
      nqn: type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'nsid?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'uuid?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      'block_size?': type('number.integer').describe('NVMeoF namespace block size'),
      'create_image?': type('boolean').describe('Create RBD image'),
      'disable_auto_resize?': type('string').describe('Disable auto resize'),
      'encryption_algorithm?': type('string').describe('Algorithm to use for encryption'),
      'encryption_format?': type('string[]').describe(
        'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas',
      ),
      'force?': type('boolean').describe(
        'Force create namespace even it image is used by other namespace',
      ),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'key_id?': type('string[]').describe(
        'Key ID(s) to use for encryption pass phrases, separated by commas',
      ),
      'load_balancing_group?': type('number.integer').describe('Load balancing group'),
      'location?': type('string').describe('Gateway location for namespace'),
      'no_auto_visible?': type('boolean').describe(
        'Namespace will be visible only for the allowed hosts',
      ),
      'nsid?': type('string').describe('Namespace ID'),
      'rados_namespace?': type('string').describe('RADOS namespace name'),
      'rbd_data_pool?': type('string').describe('RBD data pool name'),
      rbd_image_name: type('string').describe('RBD image name'),
      'rbd_image_size?': type('number.integer').describe('RBD image size'),
      'rbd_pool?': type('string').describe('RBD pool name'),
      'read_only?': type('string').describe('Read only namespace'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'size?': type('number.integer').describe('Deprecated. Use `rbd_image_size` instead'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      'trash_image?': type('boolean').describe('Trash the RBD image when namespace is removed'),
      'uuid?': type('string').describe('UUID'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceListHosts = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/list_hosts',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List all NVMeoF namespaces with their allowed hosts',
  })
  .input(
    type({
      nqn: type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'nsid?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'uuid?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceListLocations = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/list_locations',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'List namespace distribution per site locations',
  })
  .input(
    type({
      nqn: type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'nsid?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'uuid?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceNsid = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Get info from specified NVMeoF namespace',
  })
  .input(
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'force?': type('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'load_balancing_group?': type('number.integer').describe('Load balancing group'),
      'location?': type('string').describe('Namespace location'),
      'r_mbytes_per_second?': type('number.integer').describe('Read MB/s'),
      'rbd_image_size?': type('number.integer').describe('RBD image size'),
      'rw_ios_per_second?': type('number.integer').describe('Read/Write IOPS'),
      'rw_mbytes_per_second?': type('number.integer').describe('Read/Write MB/s'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      'trash_image?': type('boolean').describe('Trash RBD image after removing namespace'),
      'w_mbytes_per_second?': type('number.integer').describe('Write MB/s'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'force?': type('boolean').describe(
        'Allow adding the host to the namespace even if the host has no access to the subsystem',
      ),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'load_balancing_group?': type('number.integer').describe('Load balancing group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      location: type('string').describe('Gateway location for namespace'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      auto_visible: type('boolean').describe('True if visible to all hosts'),
      'force?': type('boolean').describe('True if visible to all hosts'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNvmeofSubsystemNqnNamespaceNsidIoStats = os
  .route({
    method: 'GET',
    path: '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/io_stats',
    tags: ['NVMe-oF Subsystem Namespace'],
    summary: 'Get IO stats from specified NVMeoF namespace',
  })
  .input(
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'server_address?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'traddr?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      rbd_image_size: type('number.integer').describe('RBD image size'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      auto_resize_enabled: type('boolean').describe(
        'Enable or disable auto resize of namespace when RBD image is resized',
      ),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'force?': type('boolean').describe('Set QOS limits even if they were changed by RBD'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'r_mbytes_per_second?': type('number.integer').describe('Read MB/s'),
      'rw_ios_per_second?': type('number.integer').describe('Read/Write IOPS'),
      'rw_mbytes_per_second?': type('number.integer').describe('Read/Write MB/s'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      'w_mbytes_per_second?': type('number.integer').describe('Write MB/s'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      rbd_trash_image_on_delete: type('boolean').describe('True if active'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      nsid: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    }),
  )
  .output(type({}))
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
    type({
      nqn: type('string'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      use_group_config_network_masks: type('boolean').describe(
        'Enable or disable the group config network mask',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsd = os
  .route({ method: 'GET', path: '/api/osd', tags: ['OSD'] })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOsd = os
  .route({
    method: 'POST',
    path: '/api/osd',
    tags: ['OSD'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ data: 'string', method: 'string', tracking_id: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdFlags = os
  .route({ method: 'GET', path: '/api/osd/flags', tags: ['OSD'], summary: 'Display OSD Flags' })
  .output(type({ list_of_flags: type('string[]').describe('') }))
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
    type({
      flags: type('string[]').describe(
        'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
      ),
    }),
  )
  .output(type({ list_of_flags: type('string[]').describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdFlagsIndividual = os
  .route({
    method: 'GET',
    path: '/api/osd/flags/individual',
    tags: ['OSD'],
    summary: 'Displays individual OSD flags',
  })
  .output(
    type({
      flags: type('string[]').describe('List of active flags'),
      osd: type('number.integer').describe('OSD ID'),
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
    type({
      flags: type({
        'nodown?': type('boolean').describe('Sets/unsets `nodown`'),
        'noin?': type('boolean').describe('Sets/unsets `noin`'),
        'noout?': type('boolean').describe('Sets/unsets `noout`'),
        'noup?': type('boolean').describe('Sets/unsets `noup`'),
      }).describe(
        'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
      ),
      ids: type('number.integer[]').describe('List of OSD ids the flags should be applied to.'),
    }),
  )
  .output(
    type({
      added: type('string[]').describe('List of added flags'),
      ids: type('number.integer[]').describe('List of updated OSDs'),
      removed: type('string[]').describe('List of removed flags'),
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
  .input(type({ svc_ids: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSafeToDestroy = os
  .route({
    method: 'GET',
    path: '/api/osd/safe_to_destroy',
    tags: ['OSD'],
    summary: 'Check If OSD is Safe to Destroy',
    description: '\n        :type ids: int|[int]\n        ',
  })
  .input(type({ ids: type('string') }))
  .output(
    type({
      active: type('number.integer[]').describe(''),
      is_safe_to_destroy: type('boolean').describe('Is OSD safe to destroy?'),
      missing_stats: type('string[]').describe(''),
      safe_to_destroy: type('string[]').describe('Is OSD safe to destroy?'),
      stored_pgs: type('string[]').describe('Stored Pool groups in Osd'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSettings = os
  .route({ method: 'GET', path: '/api/osd/settings', tags: ['OSD'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcId = os
  .route({
    method: 'GET',
    path: '/api/osd/{svc_id}',
    tags: ['OSD'],
    description:
      '\n        Returns collected data about an OSD.\n\n        :return: Returns the requested data.\n        ',
  })
  .input(type({ svc_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOsdSvcId = os
  .route({
    method: 'PUT',
    path: '/api/osd/{svc_id}',
    tags: ['OSD'],
    successDescription: 'Resource updated.',
  })
  .input(type({ svc_id: type('string'), device_class: type('string') }))
  .output(type({}))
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
    type({
      svc_id: type('string'),
      'preserve_id?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'force?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
  .input(type({ svc_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdDevices = os
  .route({ method: 'GET', path: '/api/osd/{svc_id}/devices', tags: ['OSD'] })
  .input(type({ svc_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdHistogram = os
  .route({
    method: 'GET',
    path: '/api/osd/{svc_id}/histogram',
    tags: ['OSD'],
    description: '\n        :return: Returns the histogram data.\n        ',
  })
  .input(type({ svc_id: type('string') }))
  .output(type({}))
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
  .input(type({ svc_id: type('string'), action: type('string') }))
  .output(type({}))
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
  .input(type({ svc_id: type('string') }))
  .output(type({}))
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
  .input(type({ svc_id: type('string'), weight: type('string') }))
  .output(type({}))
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
    type({
      svc_id: type('string'),
      'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOsdSvcIdSmart = os
  .route({ method: 'GET', path: '/api/osd/{svc_id}/smart', tags: ['OSD'] })
  .input(type({ svc_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCounters = os
  .route({
    method: 'GET',
    path: '/api/perf_counters',
    tags: ['PerfCounters'],
    summary: 'Display Perf Counters',
  })
  .output(
    type({
      'mon.a': type({
        '.cache_bytes': type({
          description: type('string').describe(''),
          nick: type('string').describe(''),
          priority: type('number.integer').describe(''),
          type: type('number.integer').describe(''),
          units: type('number.integer').describe(''),
          value: type('number.integer').describe(''),
        }).describe(''),
      }).describe('Service ID'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMdsServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mds/{service_id}', tags: ['MdsPerfCounter'] })
  .input(type({ service_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMgrServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mgr/{service_id}', tags: ['MgrPerfCounter'] })
  .input(type({ service_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersMonServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/mon/{service_id}', tags: ['MonPerfCounter'] })
  .input(type({ service_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersOsdServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/osd/{service_id}', tags: ['OsdPerfCounter'] })
  .input(type({ service_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersRbdMirrorServiceId = os
  .route({
    method: 'GET',
    path: '/api/perf_counters/rbd-mirror/{service_id}',
    tags: ['RgwMirrorPerfCounter'],
  })
  .input(type({ service_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersRgwServiceId = os
  .route({ method: 'GET', path: '/api/perf_counters/rgw/{service_id}', tags: ['RgwPerfCounter'] })
  .input(type({ service_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfCountersTcmuRunnerServiceId = os
  .route({
    method: 'GET',
    path: '/api/perf_counters/tcmu-runner/{service_id}',
    tags: ['TcmuRunnerPerfCounter'],
  })
  .input(type({ service_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPool = os
  .route({ method: 'GET', path: '/api/pool', tags: ['Pool'], summary: 'Display Pool List' })
  .input(
    type({
      'attrs?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        'application_metadata?': type('string[]').describe(''),
        'auid?': type('number.integer').describe(''),
        'cache_min_evict_age?': type('number.integer').describe(''),
        'cache_min_flush_age?': type('number.integer').describe(''),
        'cache_mode?': type('string').describe(''),
        'cache_target_dirty_high_ratio_micro?': type('number.integer').describe(''),
        'cache_target_dirty_ratio_micro?': type('number.integer').describe(''),
        'cache_target_full_ratio_micro?': type('number.integer').describe(''),
        'create_time?': type('string').describe(''),
        'crush_rule?': type('string').describe(''),
        'erasure_code_profile?': type('string').describe(''),
        'expected_num_objects?': type('number.integer').describe(''),
        'fast_read?': type('boolean').describe(''),
        'flags?': type('number.integer').describe(''),
        'flags_names?': type('string').describe('flags name'),
        'grade_table?': type('string[]').describe(''),
        'hit_set_count?': type('number.integer').describe(''),
        'hit_set_grade_decay_rate?': type('number.integer').describe(''),
        'hit_set_params?': type({ type: type('string').describe('') }).describe(''),
        'hit_set_period?': type('number.integer').describe(''),
        'hit_set_search_last_n?': type('number.integer').describe(''),
        'last_change?': type('string').describe(''),
        'last_force_op_resend?': type('string').describe(''),
        'last_force_op_resend_preluminous?': type('string').describe(''),
        'last_force_op_resend_prenautilus?': type('string').describe(''),
        'last_pg_merge_meta?': type({
          last_epoch_clean: type('number.integer').describe(''),
          last_epoch_started: type('number.integer').describe(''),
          ready_epoch: type('number.integer').describe(''),
          source_pgid: type('string').describe(''),
          source_version: type('string').describe(''),
          target_version: type('string').describe(''),
        }).describe(''),
        'min_read_recency_for_promote?': type('number.integer').describe(''),
        'min_size?': type('number.integer').describe(''),
        'min_write_recency_for_promote?': type('number.integer').describe(''),
        'object_hash?': type('number.integer').describe(''),
        'options?': type({
          pg_num_max: type('number.integer').describe(''),
          pg_num_min: type('number.integer').describe(''),
        }).describe(''),
        'pg_autoscale_mode?': type('string').describe(''),
        'pg_num?': type('number.integer').describe(''),
        'pg_num_pending?': type('number.integer').describe(''),
        'pg_num_target?': type('number.integer').describe(''),
        'pg_placement_num?': type('number.integer').describe(''),
        'pg_placement_num_target?': type('number.integer').describe(''),
        'pool?': type('number.integer').describe('pool id'),
        'pool_name?': type('string').describe('pool name'),
        'pool_snaps?': type('string[]').describe(''),
        'quota_max_bytes?': type('number.integer').describe(''),
        'quota_max_objects?': type('number.integer').describe(''),
        'read_tier?': type('number.integer').describe(''),
        'removed_snaps?': type('string[]').describe(''),
        'size?': type('number.integer').describe('pool size'),
        'snap_epoch?': type('number.integer').describe(''),
        'snap_mode?': type('string').describe(''),
        'snap_seq?': type('number.integer').describe(''),
        'stripe_width?': type('number.integer').describe(''),
        'target_max_bytes?': type('number.integer').describe(''),
        'target_max_objects?': type('number.integer').describe(''),
        'tier_of?': type('number.integer').describe(''),
        'tiers?': type('string[]').describe(''),
        'type?': type('string').describe('type of pool'),
        'use_gmt_hitset?': type('boolean').describe(''),
        'write_tier?': type('number.integer').describe(''),
      }),
    ).array(),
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
  .input(type({ 'pool?': 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPoolPoolName = os
  .route({ method: 'GET', path: '/api/pool/{pool_name}', tags: ['Pool'] })
  .input(
    type({
      pool_name: type('string'),
      'attrs?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPoolPoolName = os
  .route({
    method: 'PUT',
    path: '/api/pool/{pool_name}',
    tags: ['Pool'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      pool_name: type('string'),
      'application_metadata?': type('string'),
      'configuration?': type('string'),
      'flags?': type('string'),
      'rbd_mirroring?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPoolPoolName = os
  .route({
    method: 'DELETE',
    path: '/api/pool/{pool_name}',
    tags: ['Pool'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ pool_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPoolPoolNameConfiguration = os
  .route({ method: 'GET', path: '/api/pool/{pool_name}/configuration', tags: ['Pool'] })
  .input(type({ pool_name: type('string') }))
  .output(type({}))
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
    type({
      pool_name: type('string'),
      'autoscale_mode?': type('string'),
      'bulk?': type('string'),
      'crimson?': type('string'),
      'enable_ec_optimizations?': type('string'),
      'erasure_code_profile?': type('string'),
      'expected_num_objects?': type('number.integer'),
      'force_pg_limit?': type('string'),
      'pg_num?': type('number.integer'),
      'pg_num_max?': type('number.integer'),
      'pg_num_min?': type('number.integer'),
      'pgp_num?': type('number.integer'),
      'pool_type?': type('string'),
      'rule?': type('string'),
      'size?': type('number.integer'),
      'target_size_bytes?': type('number.integer'),
      'target_size_ratio?': type('number.integer'),
      'yes_i_really_mean_it?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheus = os
  .route({ method: 'GET', path: '/api/prometheus', tags: ['Prometheus'] })
  .input(
    type({
      'cluster_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusAlertgroup = os
  .route({ method: 'GET', path: '/api/prometheus/alertgroup', tags: ['Prometheus'] })
  .input(
    type({
      'cluster_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusData = os
  .route({ method: 'GET', path: '/api/prometheus/data', tags: ['Prometheus'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusNotifications = os
  .route({
    method: 'GET',
    path: '/api/prometheus/notifications',
    tags: ['PrometheusNotifications'],
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusPrometheusQueryData = os
  .route({ method: 'GET', path: '/api/prometheus/prometheus_query_data', tags: ['Prometheus'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPrometheusRemoveRemoteWrite = os
  .route({
    method: 'PUT',
    path: '/api/prometheus/remove_remote_write',
    tags: ['Prometheus'],
    successDescription: 'Resource updated.',
  })
  .input(type({ url: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusRules = os
  .route({ method: 'GET', path: '/api/prometheus/rules', tags: ['Prometheus'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPrometheusSetRemoteWrite = os
  .route({
    method: 'PUT',
    path: '/api/prometheus/set_remote_write',
    tags: ['Prometheus'],
    successDescription: 'Resource updated.',
  })
  .input(type({ remote_write_allowed_metrics: 'string', remote_write_url: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPrometheusSilence = os
  .route({
    method: 'POST',
    path: '/api/prometheus/silence',
    tags: ['Prometheus'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPrometheusSilenceSId = os
  .route({
    method: 'DELETE',
    path: '/api/prometheus/silence/{s_id}',
    tags: ['Prometheus'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ s_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrometheusSilences = os
  .route({ method: 'GET', path: '/api/prometheus/silences', tags: ['Prometheus'] })
  .output(type({}))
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
    type({
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
    type({
      account_name: type('string').describe('Account name'),
      'daemon_name?': type('string').describe('Name of the daemon'),
      'email?': type('string').describe('Email'),
      'max_access_keys?': type('number.integer').describe('Max access keys'),
      'max_buckets?': type('number.integer').describe('Max buckets'),
      'max_group?': type('number.integer').describe('Max groups'),
      'max_roles?': type('number.integer').describe('Max roles'),
      'max_users?': type('number.integer').describe('Max users'),
      'tenant?': type('string').describe('Tenant'),
    }),
  )
  .output(type({}))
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
    type({
      account_name: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      account_id: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      account_id: type('string'),
      account_name: type('string').describe('Account name'),
      'daemon_name?': type('string').describe('Name of the daemon'),
      'email?': type('string').describe('Email'),
      'max_access_keys?': type('number.integer').describe('Max access keys'),
      'max_buckets?': type('number.integer').describe('Max buckets'),
      'max_group?': type('number.integer').describe('Max groups'),
      'max_roles?': type('number.integer').describe('Max roles'),
      'max_users?': type('number.integer').describe('Max users'),
      'tenant?': type('string').describe('Tenant'),
    }),
  )
  .output(type({}))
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
    type({
      account_id: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      account_id: type('string'),
      enabled: type('string'),
      max_objects: type('string').describe('Max objects'),
      max_size: type('string').describe('Max size'),
      quota_type: type('string').describe('Quota type'),
    }),
  )
  .output(type({}))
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
    type({
      account_id: type('string'),
      quota_status: type('string').describe('Quota status'),
      quota_type: type('string').describe('Quota type'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRoles = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles',
    tags: ['RGW'],
    summary: 'List RGW roles',
  })
  .input(
    type({
      account_id: type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
    }),
  )
  .output(type({}))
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
    type({
      account_id: type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'role_assume_policy_doc?': type('string'),
      'role_name?': type('string'),
      'role_path?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      account_id: type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      max_session_duration: type('string'),
      role_name: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRolesRoleName = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}',
    tags: ['RGW'],
    summary: 'Get RGW role',
  })
  .input(
    type({
      role_name: type('string'),
      account_id: type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
    }),
  )
  .output(type({}))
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
    type({
      role_name: type('string'),
      account_id: type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
    }),
  )
  .output(type({}))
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
  .input(type({ role_name: type('string'), account_id: type('string') }))
  .output(type({}))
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
    type({
      role_name: type('string'),
      account_id: type('string'),
      policy_doc: type('string').describe('Policy document JSON'),
      policy_name: type('string').describe('Policy name'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName = os
  .route({
    method: 'GET',
    path: '/api/rgw/accounts/{account_id}/roles/{role_name}/policy/{policy_name}',
    tags: ['RgwRolePolicy'],
    summary: 'Get RGW role policy document',
    description: '\n        Get policy document for the specified role policy.\n        ',
  })
  .input(
    type({ role_name: type('string'), policy_name: type('string'), account_id: type('string') }),
  )
  .output(type({}))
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
  .input(
    type({ role_name: type('string'), policy_name: type('string'), account_id: type('string') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucket = os
  .route({ method: 'GET', path: '/api/rgw/bucket', tags: ['RgwBucket'] })
  .input(
    type({
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'uid?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      bucket: 'string',
      'bucket_policy?': 'string',
      'canned_acl?': 'string',
      'daemon_name?': 'string',
      'encryption_state?': 'string',
      'encryption_type?': 'string',
      'key_id?': 'string',
      'lock_enabled?': 'string',
      'lock_mode?': 'string',
      'lock_retention_period_days?': 'string',
      'lock_retention_period_years?': 'string',
      'placement_target?': 'string',
      'replication?': 'string',
      'tags?': 'string',
      uid: 'string',
      'zonegroup?': 'string',
    }),
  )
  .output(type({}))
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
    type({
      bucket_name: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'owner?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketGetEncryption = os
  .route({ method: 'GET', path: '/api/rgw/bucket/getEncryption', tags: ['RgwBucket'] })
  .input(
    type({
      bucket_name: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'owner?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketGetEncryptionConfig = os
  .route({ method: 'GET', path: '/api/rgw/bucket/getEncryptionConfig', tags: ['RgwBucket'] })
  .input(
    type({
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'owner?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketLifecycle = os
  .route({ method: 'GET', path: '/api/rgw/bucket/lifecycle', tags: ['RgwBucket'] })
  .input(
    type({
      'bucket_name?': type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'owner?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'tenant?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketLifecycle = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/lifecycle',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      'lifecycle?': 'string',
      'owner?': 'string',
      'tenant?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketNotification = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/notification',
    tags: ['RgwBucket'],
    summary: 'Get the bucket notification',
  })
  .input(
    type({
      bucket_name: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'owner?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      bucket_name: 'string',
      'daemon_name?': 'string',
      'notification?': 'string',
      'owner?': 'string',
    }),
  )
  .output(type({}))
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
    type({
      bucket_name: type('string'),
      notification_id: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'owner?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/ratelimit',
    tags: ['RgwBucket'],
    summary: 'Get the bucket global rate limit',
  })
  .input(
    type({
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketSetEncryptionConfig = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/setEncryptionConfig',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      'config?': 'string',
      'daemon_name?': 'string',
      'encryption_type?': 'string',
      'kms_provider?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketBucket = os
  .route({ method: 'GET', path: '/api/rgw/bucket/{bucket}', tags: ['RgwBucket'] })
  .input(
    type({
      bucket: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwBucketBucket = os
  .route({
    method: 'PUT',
    path: '/api/rgw/bucket/{bucket}',
    tags: ['RgwBucket'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      bucket: type('string'),
      bucket_id: type('string'),
      'bucket_policy?': type('string'),
      'canned_acl?': type('string'),
      'daemon_name?': type('string'),
      'encryption_state?': type('string'),
      'encryption_type?': type('string'),
      'key_id?': type('string'),
      'lifecycle?': type('string'),
      'lock_mode?': type('string'),
      'lock_retention_period_days?': type('string'),
      'lock_retention_period_years?': type('string'),
      'mfa_delete?': type('string'),
      'mfa_token_pin?': type('string'),
      'mfa_token_serial?': type('string'),
      'replication?': type('string'),
      'tags?': type('string'),
      'uid?': type('string'),
      'versioning_state?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      bucket: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwBucketUidRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/bucket/{uid}/ratelimit',
    tags: ['RgwBucket'],
    summary: 'Get the bucket rate limit',
  })
  .input(
    type({
      uid: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      'daemon_name?': type('string'),
      enabled: type('string'),
      max_read_bytes: type('string'),
      max_read_ops: type('string'),
      max_write_bytes: type('string'),
      max_write_ops: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwDaemon = os
  .route({
    method: 'GET',
    path: '/api/rgw/daemon',
    tags: ['RgwDaemon'],
    summary: 'Display RGW Daemons',
  })
  .output(
    type(
      type({
        'http_port?': type('number.integer').describe('HTTP Port'),
        'id?': type('string').describe('Daemon ID'),
        'port?': type('number.integer').describe('Port'),
        'server_hostname?': type('string').describe(''),
        'version?': type('string').describe('Ceph Version'),
        'zone_name?': type('string').describe('Zone'),
        'zonegroup_name?': type('string').describe('Zone Group'),
      }),
    ).array(),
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
    type({
      'daemon_name?': 'string',
      'realm_name?': 'string',
      'zone_name?': 'string',
      'zonegroup_name?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwDaemonSvcId = os
  .route({ method: 'GET', path: '/api/rgw/daemon/{svc_id}', tags: ['RgwDaemon'] })
  .input(type({ svc_id: type('string') }))
  .output(type({}))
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
    type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      'destination_zone?': 'string',
      flow_id: 'string',
      flow_type: 'string',
      group_id: 'string',
      'source_zone?': 'string',
      'zones?': 'string',
    }),
  )
  .output(type({}))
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
    type({
      flow_id: type('string'),
      flow_type: type('string'),
      group_id: type('string'),
      'source_zone?': type('string'),
      'destination_zone?': type('string'),
      'zones?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'bucket_name?': type('string'),
      'daemon_name?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      'destination_bucket?': 'string',
      destination_zones: 'string',
      group_id: 'string',
      'mode?': 'string',
      pipe_id: 'string',
      'source_bucket?': 'string',
      source_zones: 'string',
      'user?': 'string',
    }),
  )
  .output(type({}))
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
    type({
      group_id: type('string'),
      pipe_id: type('string'),
      'source_zones?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'destination_zones?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'bucket_name?': type('string'),
      'daemon_name?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncPolicy = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync-policy',
    tags: ['RgwMultisite'],
    summary: 'Get the sync policy',
  })
  .input(
    type({
      'bucket_name?': type('string'),
      'zonegroup_name?': type('string'),
      'all_policy?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'daemon_name?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      group_id: 'string',
      status: 'string',
    }),
  )
  .output(type({}))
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
    type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      group_id: 'string',
      status: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncPolicyGroupGroupId = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync-policy-group/{group_id}',
    tags: ['RgwMultisite'],
    summary: 'Get the sync policy group',
  })
  .input(
    type({
      group_id: type('string'),
      'bucket_name?': type('string'),
      'daemon_name?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      group_id: type('string'),
      'bucket_name?': type('string'),
      'daemon_name?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwMultisiteSyncStatus = os
  .route({
    method: 'GET',
    path: '/api/rgw/multisite/sync_status',
    tags: ['RgwMultisite'],
    summary: 'Get the sync status',
  })
  .input(
    type({
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealm = os
  .route({ method: 'GET', path: '/api/rgw/realm', tags: ['RgwRealm'] })
  .input(
    type({
      'replicable?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwRealm = os
  .route({
    method: 'POST',
    path: '/api/rgw/realm',
    tags: ['RgwRealm'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ default: 'string', realm_name: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmGetAllRealmsInfo = os
  .route({ method: 'GET', path: '/api/rgw/realm/get_all_realms_info', tags: ['RgwRealm'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmGetRealmTokens = os
  .route({ method: 'GET', path: '/api/rgw/realm/get_realm_tokens', tags: ['RgwRealm'] })
  .output(type({}))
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
    type({
      'placement_spec?': 'string',
      port: 'string',
      realm_token: 'string',
      'tier_type?': 'string',
      zone_name: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwRealmRealmName = os
  .route({ method: 'GET', path: '/api/rgw/realm/{realm_name}', tags: ['RgwRealm'] })
  .input(type({ realm_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwRealmRealmName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/realm/{realm_name}',
    tags: ['RgwRealm'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      realm_name: type('string'),
      'default?': type('string'),
      new_realm_name: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRgwRealmRealmName = os
  .route({
    method: 'DELETE',
    path: '/api/rgw/realm/{realm_name}',
    tags: ['RgwRealm'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ realm_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwSite = os
  .route({ method: 'GET', path: '/api/rgw/site', tags: ['RgwSite'] })
  .input(
    type({
      'query?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwTopic = os
  .route({
    method: 'GET',
    path: '/api/rgw/topic',
    tags: ['RGW Topic Management'],
    summary: 'Get RGW Topic List',
  })
  .output(type({}))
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
    type({
      'ack_level?': type('string').describe('Amqp ack level'),
      'amqp_exchange?': type('string').describe('Amqp exchange'),
      'ca_location?': type('string').describe('Ca location'),
      'cloud_events?': type('string').describe('Cloud events'),
      'daemon_name?': type('string').describe('Name of the daemon'),
      'kafka_brokers?': type('string').describe('Kafka brokers'),
      'max_retries?': type('string').describe('Max retries'),
      'mechanism?': type('string').describe('Mechanism'),
      name: type('string').describe('Name of the topic'),
      'opaque_data?': type('string').describe('OpaqueData'),
      'owner?': type('string').describe('Name of the owner'),
      'persistent?': type('boolean').describe('Persistent'),
      'policy?': type('string').describe('Policy'),
      'push_endpoint?': type('string').describe('Push Endpoint'),
      'retry_sleep_duration?': type('string').describe('Retry sleep duration'),
      'time_to_live?': type('string').describe('Time to live'),
      'use_ssl?': type('boolean').describe('Use ssl'),
      'verify_ssl?': type('boolean').describe('Verify ssl'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwTopicKey = os
  .route({
    method: 'GET',
    path: '/api/rgw/topic/{key}',
    tags: ['RGW Topic Management'],
    summary: 'Get RGW Topic',
  })
  .input(type({ key: type('string') }))
  .output(type({}))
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
  .input(type({ key: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUser = os
  .route({ method: 'GET', path: '/api/rgw/user', tags: ['RgwUser'], summary: 'Display RGW Users' })
  .input(
    type({
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ list_of_users: type('string[]').describe('list of rgw users') }))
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
    type({
      'access_key?': 'string',
      'account_id?': 'number.integer',
      'account_policies?': 'number.integer',
      'account_root_user?': 'number.integer',
      'daemon_name?': 'string',
      display_name: 'string',
      'email?': 'string',
      'generate_key?': 'string',
      'max_buckets?': 'string',
      'secret_key?': 'string',
      'suspended?': 'string',
      'system?': 'string',
      uid: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserGetEmails = os
  .route({ method: 'GET', path: '/api/rgw/user/get_emails', tags: ['RgwUser'] })
  .input(
    type({
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/user/ratelimit',
    tags: ['RgwUser'],
    summary: 'Get the user global rate limit',
  })
  .input(
    type({
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUid = os
  .route({ method: 'GET', path: '/api/rgw/user/{uid}', tags: ['RgwUser'] })
  .input(
    type({
      uid: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      'account_id?': type('number.integer'),
      'account_policies?': type('number.integer'),
      'account_root_user?': type('number.integer'),
      'daemon_name?': type('string'),
      'display_name?': type('string'),
      'email?': type('string'),
      'max_buckets?': type('string'),
      'suspended?': type('string'),
      'system?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      'daemon_name?': type('string'),
      perm: type('string'),
      type: type('string'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      type: type('string'),
      perm: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      'access_key?': type('string'),
      'daemon_name?': type('string'),
      'generate_key?': type('string'),
      'key_type?': type('string'),
      'secret_key?': type('string'),
      'subuser?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      'key_type?': type('string'),
      'subuser?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'access_key?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUidQuota = os
  .route({ method: 'GET', path: '/api/rgw/user/{uid}/quota', tags: ['RgwUser'] })
  .input(
    type({
      uid: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwUserUidQuota = os
  .route({
    method: 'PUT',
    path: '/api/rgw/user/{uid}/quota',
    tags: ['RgwUser'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      uid: type('string'),
      'daemon_name?': type('string'),
      enabled: type('string'),
      max_objects: type('string'),
      max_size_kb: type('number.integer'),
      quota_type: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwUserUidRatelimit = os
  .route({
    method: 'GET',
    path: '/api/rgw/user/{uid}/ratelimit',
    tags: ['RgwUser'],
    summary: 'Get the user rate limit',
  })
  .input(
    type({
      uid: type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      'daemon_name?': type('string'),
      'enabled?': type('boolean'),
      'max_read_bytes?': type('number.integer'),
      'max_read_ops?': type('number.integer'),
      'max_write_bytes?': type('number.integer'),
      'max_write_ops?': type('number.integer'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      access: type('string'),
      'access_key?': type('string'),
      'daemon_name?': type('string'),
      'generate_secret?': type('string'),
      'key_type?': type('string'),
      'secret_key?': type('string'),
      subuser: type('string'),
    }),
  )
  .output(type({}))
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
    type({
      uid: type('string'),
      subuser: type('string'),
      'purge_keys?': type('string'),
      'daemon_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZone = os
  .route({ method: 'GET', path: '/api/rgw/zone', tags: ['RgwZone'] })
  .output(type({}))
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
    type({
      'access_key?': 'string',
      'default?': 'boolean',
      'master?': 'boolean',
      'secret_key?': 'string',
      'sync_from?': 'string',
      'sync_from_all?': 'string',
      'tier_type?': 'string',
      'zone_endpoints?': 'string',
      zone_name: 'string',
      'zonegroup_name?': 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneCreateSystemUser = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/create_system_user',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(type({ userName: 'string', zoneName: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetAllZonesInfo = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_all_zones_info', tags: ['RgwZone'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetPoolNames = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_pool_names', tags: ['RgwZone'] })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneGetUserList = os
  .route({ method: 'GET', path: '/api/rgw/zone/get_user_list', tags: ['RgwZone'] })
  .input(
    type({
      'zoneName?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'realmName?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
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
    type({
      'compression?': 'string',
      data_pool: 'string',
      placement_target: 'string',
      storage_class: 'string',
      zone_name: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneStorageClass = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/storage-class',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      'compression?': 'string',
      data_pool: 'string',
      placement_target: 'string',
      storage_class: 'string',
      zone_name: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZoneZoneName = os
  .route({ method: 'GET', path: '/api/rgw/zone/{zone_name}', tags: ['RgwZone'] })
  .input(type({ zone_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZoneZoneName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zone/{zone_name}',
    tags: ['RgwZone'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      zone_name: type('string'),
      'access_key?': type('string'),
      'compression?': type('string'),
      'data_extra_pool?': type('string'),
      'data_pool?': type('string'),
      'data_pool_class?': type('string'),
      'default?': type('string'),
      'index_pool?': type('string'),
      'master?': type('string'),
      new_zone_name: type('string'),
      'placement_target?': type('string'),
      'secret_key?': type('string'),
      'storage_class?': type('string'),
      'sync_from?': type('string'),
      'sync_from_all?': type('string'),
      'sync_from_rm?': type('string'),
      'tier_type?': type('string'),
      'zone_endpoints?': type('string'),
      zonegroup_name: type('string'),
    }),
  )
  .output(type({}))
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
    type({
      zone_name: type('string'),
      delete_pools: type('string'),
      'pools?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'zonegroup_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'realm_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroup = os
  .route({ method: 'GET', path: '/api/rgw/zonegroup', tags: ['RgwZonegroup'] })
  .output(type({}))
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
    type({
      'default?': 'string',
      'master?': 'string',
      realm_name: 'string',
      'zonegroup_endpoints?': 'string',
      zonegroup_name: 'string',
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupGetAllZonegroupsInfo = os
  .route({
    method: 'GET',
    path: '/api/rgw/zonegroup/get_all_zonegroups_info',
    tags: ['RgwZonegroup'],
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId = os
  .route({
    method: 'GET',
    path: '/api/rgw/zonegroup/get_placement_target_by_placement_id/{placement_id}',
    tags: ['RgwZonegroup'],
  })
  .input(type({ placement_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRgwZonegroupStorageClass = os
  .route({
    method: 'POST',
    path: '/api/rgw/zonegroup/storage-class',
    tags: ['RgwZonegroup'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ 'placement_targets?': 'string', zone_group: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZonegroupStorageClass = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zonegroup/storage-class',
    tags: ['RgwZonegroup'],
    successDescription: 'Resource updated.',
  })
  .input(type({ 'placement_targets?': 'string', zone_group: 'string' }))
  .output(type({}))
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
    type({
      placement_id: type('string'),
      storage_class: type('string'),
      'zone_name?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRgwZonegroupZonegroupName = os
  .route({ method: 'GET', path: '/api/rgw/zonegroup/{zonegroup_name}', tags: ['RgwZonegroup'] })
  .input(type({ zonegroup_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRgwZonegroupZonegroupName = os
  .route({
    method: 'PUT',
    path: '/api/rgw/zonegroup/{zonegroup_name}',
    tags: ['RgwZonegroup'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      zonegroup_name: type('string'),
      'add_zones?': type('string'),
      'default?': type('string'),
      'master?': type('string'),
      new_zonegroup_name: type('string'),
      'placement_targets?': type('string'),
      realm_name: type('string'),
      'remove_zones?': type('string'),
      'zonegroup_endpoints?': type('string'),
    }),
  )
  .output(type({}))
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
    type({
      zonegroup_name: type('string'),
      delete_pools: type('string'),
      'pools?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'realm_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRole = os
  .route({ method: 'GET', path: '/api/role', tags: ['Role'], summary: 'Display Role list' })
  .output(
    type(
      type({
        'description?': type('string').describe('Role Descriptions'),
        'name?': type('string').describe('Role Name'),
        'scopes_permissions?': type({ cephfs: type('string[]').describe('') }).describe(''),
        'system?': type('boolean').describe(''),
      }),
    ).array(),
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
  .input(type({ 'description?': 'string', 'name?': 'string', 'scopes_permissions?': 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRoleName = os
  .route({ method: 'GET', path: '/api/role/{name}', tags: ['Role'] })
  .input(type({ name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRoleName = os
  .route({
    method: 'PUT',
    path: '/api/role/{name}',
    tags: ['Role'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      name: type('string'),
      'description?': type('string'),
      'scopes_permissions?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRoleName = os
  .route({
    method: 'DELETE',
    path: '/api/role/{name}',
    tags: ['Role'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRoleNameClone = os
  .route({
    method: 'POST',
    path: '/api/role/{name}/clone',
    tags: ['Role'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(type({ name: type('string'), new_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiService = os
  .route({ method: 'GET', path: '/api/service', tags: ['Service'] })
  .input(
    type({
      'service_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(type({}))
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
  .input(type({ service_name: 'string', service_spec: 'string' }))
  .output(type({}))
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
    type({
      'status?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'scope?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'service_type?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'include_cephadm_signed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type(
      type({
        'cert_name?': type('string').describe('Certificate name'),
        'common_name?': type('string').describe('Certificate common name (CN)'),
        'days_to_expiration?': type('number.integer').describe('Days remaining until expiration'),
        'expiry_date?': type('string').describe('Certificate expiration date'),
        'issuer?': type('string').describe('Certificate issuer distinguished name'),
        'scope?': type('string').describe('Certificate scope (SERVICE, HOST, or GLOBAL)'),
        'signed_by?': type('string').describe('Certificate issuer (user or cephadm)'),
        'status?': type('string').describe(
          'Certificate status (valid, expiring, expired, invalid)',
        ),
        'target?': type('string').describe('Certificate target (service name or hostname)'),
      }),
    ).array(),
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
  .output(type({ certificate: type('string').describe('Root CA certificate in PEM format') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceCertificateServiceName = os
  .route({
    method: 'GET',
    path: '/api/service/certificate/{service_name}',
    tags: ['Service'],
    description:
      "\n        Get detailed certificate information for a service.\n\n        :param service_name: The service name, e.g. 'rgw.myzone'.\n        :return: Detailed certificate information including full certificate details\n        ",
  })
  .input(type({ service_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceKnownTypes = os
  .route({
    method: 'GET',
    path: '/api/service/known_types',
    tags: ['Service'],
    description:
      "\n        Get a list of known service types, e.g. 'alertmanager',\n        'node-exporter', 'osd' or 'rgw'.\n        ",
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceServiceName = os
  .route({ method: 'GET', path: '/api/service/{service_name}', tags: ['Service'] })
  .input(type({ service_name: type('string') }))
  .output(type({}))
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
  .input(type({ service_name: type('string'), service_spec: type('string') }))
  .output(type({}))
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
  .input(type({ service_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServiceServiceNameDaemons = os
  .route({ method: 'GET', path: '/api/service/{service_name}/daemons', tags: ['Service'] })
  .input(type({ service_name: type('string') }))
  .output(type({}))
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
    type({
      'names?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type(
      type({
        'default?': type('boolean').describe('Default Settings'),
        'name?': type('string').describe('Settings Name'),
        'type?': type('string').describe('Type of Settings'),
        'value?': type('boolean').describe('Settings Value'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSettings = os
  .route({
    method: 'PUT',
    path: '/api/settings',
    tags: ['Settings'],
    successDescription: 'Resource updated.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSettingsName = os
  .route({
    method: 'GET',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    description:
      '\n        Get the given option.\n        :param name: The name of the option.\n        :return: Returns a dict containing the name, type,\n        default value and current value of the given option.\n        :rtype: dict\n        ',
  })
  .input(type({ name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSettingsName = os
  .route({
    method: 'PUT',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    successDescription: 'Resource updated.',
  })
  .input(type({ name: type('string'), value: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSettingsName = os
  .route({
    method: 'DELETE',
    path: '/api/settings/{name}',
    tags: ['Settings'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ name: type('string') }))
  .output(type({}))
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
    type(
      type({
        'auth_mode?': type('string').describe("Either 'active-directory' or 'user'"),
        'cluster_id?': type('string').describe('Unique identifier for the cluster'),
        'custom_dns?': type('string[]').describe('List of custom DNS server addresses'),
        'domain_settings?': type({
          join_sources: type(
            type({
              ref: type('string').describe('Reference identifier for the join auth resource'),
              source_type: type('string').describe('resource'),
            }),
          )
            .array()
            .describe('List of join auth sources for domain settings'),
          realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
        }).describe('Domain-specific settings for active-directory auth mode'),
        'intent?': type('string').describe(
          "Desired state of the resource, e.g., 'present' or 'removed'",
        ),
        'placement?': type({
          count: type('number.integer').describe('Number of instances to place'),
        }).describe('Placement configuration for the resource'),
        'public_addrs?': type(
          type({
            address: type('string').describe(
              "This address will be assigned to one of the host's network devices",
            ),
            destination: type('string').describe(
              'Defines where the system will assign the managed IPs.',
            ),
          }),
        )
          .array()
          .describe('Public Address'),
        'resource_type?': type('string').describe('ceph.smb.cluster'),
        'user_group_settings?': type(
          type({
            ref: type('string').describe('Reference identifier for the user group resource'),
            source_type: type('string').describe('resource'),
          }),
        )
          .array()
          .describe('User group settings for user auth mode'),
      }),
    ).array(),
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
  .input(type({ cluster_resource: type('string').describe('cluster_resource') }))
  .output(
    type({
      results: type(
        type({
          resource: type({
            auth_mode: type('string').describe("Either 'active-directory' or 'user'"),
            cluster_id: type('string').describe('Unique identifier for the cluster'),
            custom_dns: type('string[]').describe('List of custom DNS server addresses'),
            domain_settings: type({
              join_sources: type(
                type({
                  ref: type('string').describe('Reference identifier for the join auth resource'),
                  source_type: type('string').describe('resource'),
                }),
              )
                .array()
                .describe('List of join auth sources for domain settings'),
              realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
            }).describe('Domain-specific settings for active-directory auth mode'),
            intent: type('string').describe(
              "Desired state of the resource, e.g., 'present' or 'removed'",
            ),
            placement: type({
              count: type('number.integer').describe('Number of instances to place'),
            }).describe('Placement configuration for the resource'),
            public_addrs: type(
              type({
                address: type('string').describe(
                  "This address will be assigned to one of the host's network devices",
                ),
                destination: type('string').describe(
                  'Defines where the system will assign the managed IPs.',
                ),
              }),
            )
              .array()
              .describe('Public Address'),
            resource_type: type('string').describe('ceph.smb.cluster'),
            user_group_settings: type(
              type({
                ref: type('string').describe('Reference identifier for the user group resource'),
                source_type: type('string').describe('resource'),
              }),
            )
              .array()
              .describe('User group settings for user auth mode'),
          }).describe('Resource'),
          state: type('string').describe(
            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
          ),
          success: type('boolean').describe('Indicates if the operation was successful'),
        }),
      )
        .array()
        .describe('List of operation results'),
      success: type('boolean').describe('Indicates if the overall operation was successful'),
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
  .input(type({ cluster_id: type('string') }))
  .output(
    type({
      auth_mode: type('string').describe("Either 'active-directory' or 'user'"),
      cluster_id: type('string').describe('Unique identifier for the cluster'),
      custom_dns: type('string[]').describe('List of custom DNS server addresses'),
      domain_settings: type({
        join_sources: type(
          type({
            ref: type('string').describe('Reference identifier for the join auth resource'),
            source_type: type('string').describe('resource'),
          }),
        )
          .array()
          .describe('List of join auth sources for domain settings'),
        realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
      }).describe('Domain-specific settings for active-directory auth mode'),
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      placement: type({
        count: type('number.integer').describe('Number of instances to place'),
      }).describe('Placement configuration for the resource'),
      public_addrs: type(
        type({
          address: type('string').describe(
            "This address will be assigned to one of the host's network devices",
          ),
          destination: type('string').describe(
            'Defines where the system will assign the managed IPs.',
          ),
        }),
      )
        .array()
        .describe('Public Address'),
      resource_type: type('string').describe('ceph.smb.cluster'),
      user_group_settings: type(
        type({
          ref: type('string').describe('Reference identifier for the user group resource'),
          source_type: type('string').describe('resource'),
        }),
      )
        .array()
        .describe('User group settings for user auth mode'),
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
  .input(type({ cluster_id: type('string') }))
  .output(type({}))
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
    type(
      type({
        'auth?': type({
          password: type('string').describe('Password for authentication'),
          username: type('string').describe('Username for authentication'),
        }).describe('Authentication credentials'),
        'auth_id?': type('string').describe('Unique identifier for the join auth resource'),
        'intent?': type('string').describe(
          "Desired state of the resource, e.g., 'present' or 'removed'",
        ),
        'linked_to_cluster?': type('string').describe(
          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        ),
        'resource_type?': type('string').describe('ceph.smb.join.auth'),
      }),
    ).array(),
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
  .input(type({ join_auth: 'string' }))
  .output(
    type({
      results: type(
        type({
          resource: type({
            auth: type({
              password: type('string').describe('Password for authentication'),
              username: type('string').describe('Username for authentication'),
            }).describe('Authentication credentials'),
            auth_id: type('string').describe('Unique identifier for the join auth resource'),
            intent: type('string').describe(
              "Desired state of the resource, e.g., 'present' or 'removed'",
            ),
            linked_to_cluster: type('string').describe(
              'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
            ),
            resource_type: type('string').describe('ceph.smb.join.auth'),
          }).describe('Resource'),
          state: type('string').describe(
            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
          ),
          success: type('boolean').describe('Indicates if the operation was successful'),
        }),
      )
        .array()
        .describe('List of operation results'),
      success: type('boolean').describe('Indicates if the overall operation was successful'),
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
  .input(type({ auth_id: type('string') }))
  .output(
    type({
      auth: type({
        password: type('string').describe('Password for authentication'),
        username: type('string').describe('Username for authentication'),
      }).describe('Authentication credentials'),
      auth_id: type('string').describe('Unique identifier for the join auth resource'),
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      linked_to_cluster: type('string').describe(
        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
      ),
      resource_type: type('string').describe('ceph.smb.join.auth'),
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
  .input(type({ auth_id: type('string') }))
  .output(type({}))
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
  .input(type({ 'cluster_id?': type('string') }))
  .output(
    type({
      browseable: type('boolean').describe('Indicates if the share is browseable'),
      cephfs: type({
        path: type('string').describe('Path within the CephFS file system'),
        provider: type('string').describe("Provider of the CephFS share, e.g., 'samba-vfs'"),
        subvolume: type('string').describe('Subvolume within the CephFS file system'),
        subvolumegroup: type('string').describe('Subvolume Group in CephFS file system'),
        volume: type('string').describe('Name of the CephFS file system'),
      }).describe('Configuration for the CephFS share'),
      cluster_id: type('string').describe('Unique identifier for the cluster'),
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      name: type('string').describe('Name of the share'),
      read_bw_limit: type('number.integer').describe('QoS: max read bandwidth B/s (0=disabled)'),
      read_delay_max: type('number.integer').describe('QoS: max read delay in seconds (0-300)'),
      read_iops_limit: type('number.integer').describe('QoS: max read IOPS (0=disabled)'),
      readonly: type('boolean').describe('Indicates if the share is read-only'),
      resource_type: type('string').describe('ceph.smb.share'),
      share_id: type('string').describe('Unique identifier for the share'),
      write_bw_limit: type('number.integer').describe('QoS: max write bandwidth B/s (0=disabled)'),
      write_delay_max: type('number.integer').describe('QoS: max write delay in seconds (0-300)'),
      write_iops_limit: type('number.integer').describe('QoS: max write IOPS (0=disabled)'),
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
  .input(type({ share_resource: type('string').describe('share_resource') }))
  .output(
    type({
      results: type(
        type({
          resource: type({
            browseable: type('boolean').describe('Indicates if the share is browseable'),
            cephfs: type({
              path: type('string').describe('Path within the CephFS file system'),
              provider: type('string').describe("Provider of the CephFS share, e.g., 'samba-vfs'"),
              subvolume: type('string').describe('Subvolume within the CephFS file system'),
              subvolumegroup: type('string').describe('Subvolume Group in CephFS file system'),
              volume: type('string').describe('Name of the CephFS file system'),
            }).describe('Configuration for the CephFS share'),
            cluster_id: type('string').describe('Unique identifier for the cluster'),
            intent: type('string').describe(
              "Desired state of the resource, e.g., 'present' or 'removed'",
            ),
            name: type('string').describe('Name of the share'),
            read_bw_limit: type('number.integer').describe(
              'QoS: max read bandwidth B/s (0=disabled)',
            ),
            read_delay_max: type('number.integer').describe(
              'QoS: max read delay in seconds (0-300)',
            ),
            read_iops_limit: type('number.integer').describe('QoS: max read IOPS (0=disabled)'),
            readonly: type('boolean').describe('Indicates if the share is read-only'),
            resource_type: type('string').describe('ceph.smb.share'),
            share_id: type('string').describe('Unique identifier for the share'),
            write_bw_limit: type('number.integer').describe(
              'QoS: max write bandwidth B/s (0=disabled)',
            ),
            write_delay_max: type('number.integer').describe(
              'QoS: max write delay in seconds (0-300)',
            ),
            write_iops_limit: type('number.integer').describe('QoS: max write IOPS (0=disabled)'),
          }).describe('Resource'),
          state: type('string').describe(
            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
          ),
          success: type('boolean').describe('Indicates if the operation was successful'),
        }),
      )
        .array()
        .describe('List of operation results'),
      success: type('boolean').describe('Indicates if the overall operation was successful'),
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
    type({
      cluster_id: type('string').describe('Unique identifier for the cluster'),
      'read_bw_limit?': type('number.integer').describe('Max read bandwidth B/s (0=disabled)'),
      'read_delay_max?': type('number.integer').describe('Max read delay in seconds (0-300)'),
      'read_iops_limit?': type('number.integer').describe('Max read IOPS (0=disabled, 0-1000000)'),
      share_id: type('string').describe('Unique identifier for the share'),
      'write_bw_limit?': type('number.integer').describe('Max write bandwidth B/s (0=disabled)'),
      'write_delay_max?': type('number.integer').describe('Max write delay in seconds (0-300)'),
      'write_iops_limit?': type('number.integer').describe(
        'Max write IOPS (0=disabled, 0-1000000)',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSmbShareClusterIdShareId = os
  .route({
    method: 'GET',
    path: '/api/smb/share/{cluster_id}/{share_id}',
    tags: ['SMB'],
    summary: 'Get an smb share',
    description: '\n        Get an smb share by cluster and share id\n        ',
  })
  .input(type({ cluster_id: type('string'), share_id: type('string') }))
  .output(
    type({
      browseable: type('boolean').describe('Indicates if the share is browseable'),
      cephfs: type({
        path: type('string').describe('Path within the CephFS file system'),
        provider: type('string').describe("Provider of the CephFS share, e.g., 'samba-vfs'"),
        subvolume: type('string').describe('Subvolume within the CephFS file system'),
        subvolumegroup: type('string').describe('Subvolume Group in CephFS file system'),
        volume: type('string').describe('Name of the CephFS file system'),
      }).describe('Configuration for the CephFS share'),
      cluster_id: type('string').describe('Unique identifier for the cluster'),
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      name: type('string').describe('Name of the share'),
      read_bw_limit: type('number.integer').describe('QoS: max read bandwidth B/s (0=disabled)'),
      read_delay_max: type('number.integer').describe('QoS: max read delay in seconds (0-300)'),
      read_iops_limit: type('number.integer').describe('QoS: max read IOPS (0=disabled)'),
      readonly: type('boolean').describe('Indicates if the share is read-only'),
      resource_type: type('string').describe('ceph.smb.share'),
      share_id: type('string').describe('Unique identifier for the share'),
      write_bw_limit: type('number.integer').describe('QoS: max write bandwidth B/s (0=disabled)'),
      write_delay_max: type('number.integer').describe('QoS: max write delay in seconds (0-300)'),
      write_iops_limit: type('number.integer').describe('QoS: max write IOPS (0=disabled)'),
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
  .input(type({ cluster_id: type('string'), share_id: type('string') }))
  .output(type({}))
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
    type(
      type({
        'intent?': type('string').describe(
          "Desired state of the resource, e.g., 'present' or 'removed'",
        ),
        'linked_to_cluster?': type('string').describe(
          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        ),
        'resource_type?': type('string').describe('ceph.smb.usersgroups'),
        'users_groups_id?': type('string').describe(
          'A short string identifying the usersgroups resource',
        ),
        'values?': type({
          groups: type(type({ name: type('string').describe('The name of the group') }))
            .array()
            .describe('List of group objects, each containing a name'),
          users: type(
            type({
              name: type('string').describe('The user name'),
              password: type('string').describe('The password for the user'),
            }),
          )
            .array()
            .describe('List of user objects, each containing a name and password'),
        }).describe('Required object containing users and groups information'),
      }),
    ).array(),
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
  .input(type({ usersgroups: 'string' }))
  .output(
    type({
      results: type(
        type({
          resource: type({
            results: type(
              type({
                resource: type({
                  auth: type({
                    password: type('string').describe('Password for authentication'),
                    username: type('string').describe('Username for authentication'),
                  }).describe('Authentication credentials'),
                  auth_id: type('string').describe('Unique identifier for the join auth resource'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  linked_to_cluster: type('string').describe(
                    'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                  ),
                  resource_type: type('string').describe('ceph.smb.join.auth'),
                }).describe('Resource'),
                state: type('string').describe(
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                ),
                success: type('boolean').describe('Indicates if the operation was successful'),
              }),
            )
              .array()
              .describe('List of operation results'),
            success: type('boolean').describe('Indicates if the overall operation was successful'),
          }).describe('Resource'),
          state: type('string').describe(
            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
          ),
          success: type('boolean').describe('Indicates if the operation was successful'),
        }),
      )
        .array()
        .describe('List of operation results'),
      success: type('boolean').describe('Indicates if the overall operation was successful'),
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
  .input(type({ users_groups_id: type('string') }))
  .output(
    type({
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      linked_to_cluster: type('string').describe(
        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
      ),
      resource_type: type('string').describe('ceph.smb.usersgroups'),
      users_groups_id: type('string').describe(
        'A short string identifying the usersgroups resource',
      ),
      values: type({
        groups: type(type({ name: type('string').describe('The name of the group') }))
          .array()
          .describe('List of group objects, each containing a name'),
        users: type(
          type({
            name: type('string').describe('The user name'),
            password: type('string').describe('The password for the user'),
          }),
        )
          .array()
          .describe('List of user objects, each containing a name and password'),
      }).describe('Required object containing users and groups information'),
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
  .input(type({ users_groups_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSummary = os
  .route({ method: 'GET', path: '/api/summary', tags: ['Summary'], summary: 'Display Summary' })
  .output(
    type({
      executing_tasks: type('string[]').describe(''),
      finished_tasks: type(
        type({
          begin_time: type('string').describe(''),
          duration: type('number.integer').describe(''),
          end_time: type('string').describe(''),
          exception: type('string').describe(''),
          metadata: type({ pool: type('number.integer').describe('') }).describe(''),
          name: type('string').describe(''),
          progress: type('number.integer').describe(''),
          ret_value: type('string').describe(''),
          success: type('boolean').describe(''),
        }),
      )
        .array()
        .describe(''),
      have_mon_connection: type('string').describe(''),
      health_status: type('string').describe(''),
      mgr_host: type('string').describe(''),
      mgr_id: type('string').describe(''),
      rbd_mirroring: type({
        errors: type('number.integer').describe(''),
        warnings: type('number.integer').describe(''),
      }).describe(''),
      version: type('string').describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTask = os
  .route({ method: 'GET', path: '/api/task', tags: ['Task'], summary: 'Display Tasks' })
  .input(
    type({
      'name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type({
      executing_tasks: type('string').describe('ongoing executing tasks'),
      finished_tasks: type(
        type({
          begin_time: type('string').describe('Task begin time'),
          duration: type('number.integer').describe(''),
          end_time: type('string').describe('Task end time'),
          exception: type('boolean').describe(''),
          metadata: type({ pool: type('number.integer').describe('') }).describe(''),
          name: type('string').describe('finished tasks name'),
          progress: type('number.integer').describe('Progress of tasks'),
          ret_value: type('boolean').describe(''),
          success: type('boolean').describe(''),
        }),
      )
        .array()
        .describe(''),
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
  .input(type({ 'enable?': 'boolean', 'license_name?': 'string' }))
  .output(type({}))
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
    type({
      device_report: type('string').describe(''),
      report: type({
        balancer: type({
          active: type('boolean').describe(''),
          mode: type('string').describe(''),
        }).describe(''),
        channels: type('string[]').describe(''),
        channels_available: type('string[]').describe(''),
        config: type({
          active_changed: type('string[]').describe(''),
          cluster_changed: type('string[]').describe(''),
        }).describe(''),
        crashes: type('number.integer[]').describe(''),
        created: type('string').describe(''),
        crush: type({
          bucket_algs: type({ straw2: type('number.integer').describe('') }).describe(''),
          bucket_sizes: type({
            '1': type('number.integer').describe(''),
            '3': type('number.integer').describe(''),
          }).describe(''),
          bucket_types: type({
            '1': type('number.integer').describe(''),
            '11': type('number.integer').describe(''),
          }).describe(''),
          compat_weight_set: type('boolean').describe(''),
          device_classes: type('number.integer[]').describe(''),
          num_buckets: type('number.integer').describe(''),
          num_devices: type('number.integer').describe(''),
          num_rules: type('number.integer').describe(''),
          num_types: type('number.integer').describe(''),
          num_weight_sets: type('number.integer').describe(''),
          tunables: type({
            allowed_bucket_algs: type('number.integer').describe(''),
            choose_local_fallback_tries: type('number.integer').describe(''),
            choose_local_tries: type('number.integer').describe(''),
            choose_total_tries: type('number.integer').describe(''),
            chooseleaf_descend_once: type('number.integer').describe(''),
            chooseleaf_stable: type('number.integer').describe(''),
            chooseleaf_vary_r: type('number.integer').describe(''),
            has_v2_rules: type('number.integer').describe(''),
            has_v3_rules: type('number.integer').describe(''),
            has_v4_buckets: type('number.integer').describe(''),
            has_v5_rules: type('number.integer').describe(''),
            legacy_tunables: type('number.integer').describe(''),
            minimum_required_version: type('string').describe(''),
            optimal_tunables: type('number.integer').describe(''),
            profile: type('string').describe(''),
            require_feature_tunables: type('number.integer').describe(''),
            require_feature_tunables2: type('number.integer').describe(''),
            require_feature_tunables3: type('number.integer').describe(''),
            require_feature_tunables5: type('number.integer').describe(''),
            straw_calc_version: type('number.integer').describe(''),
          }).describe(''),
        }).describe(''),
        fs: type({
          count: type('number.integer').describe(''),
          feature_flags: type({
            enable_multiple: type('boolean').describe(''),
            ever_enabled_multiple: type('boolean').describe(''),
          }).describe(''),
          filesystems: type('number.integer[]').describe(''),
          num_standby_mds: type('number.integer').describe(''),
          total_num_mds: type('number.integer').describe(''),
        }).describe(''),
        hosts: type({
          num: type('number.integer').describe(''),
          num_with_mds: type('number.integer').describe(''),
          num_with_mgr: type('number.integer').describe(''),
          num_with_mon: type('number.integer').describe(''),
          num_with_osd: type('number.integer').describe(''),
        }).describe(''),
        leaderboard: type('boolean').describe(''),
        license: type('string').describe(''),
        metadata: type({
          mon: type({
            arch: type({ x86_64: type('number.integer').describe('') }).describe(''),
            ceph_version: type({
              'ceph version 16.0.0-3151-gf202994fcf': type('number.integer').describe(''),
            }).describe(''),
            cpu: type({
              'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': type('number.integer').describe(''),
            }).describe(''),
            distro: type({ centos: type('number.integer').describe('') }).describe(''),
            distro_description: type({
              'CentOS Linux 8 (Core)': type('number.integer').describe(''),
            }).describe(''),
            kernel_description: type({
              '#1 SMP Wed Jul 1 19:53:01 UTC 2020': type('number.integer').describe(''),
            }).describe(''),
            kernel_version: type({
              '5.7.7-200.fc32.x86_64': type('number.integer').describe(''),
            }).describe(''),
            os: type({ Linux: type('number.integer').describe('') }).describe(''),
          }).describe(''),
          osd: type({
            arch: type({ x86_64: type('number.integer').describe('') }).describe(''),
            ceph_version: type({
              'ceph version 16.0.0-3151-gf202994fcf': type('number.integer').describe(''),
            }).describe(''),
            cpu: type({
              'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': type('number.integer').describe(''),
            }).describe(''),
            distro: type({ centos: type('number.integer').describe('') }).describe(''),
            distro_description: type({
              'CentOS Linux 8 (Core)': type('number.integer').describe(''),
            }).describe(''),
            kernel_description: type({
              '#1 SMP Wed Jul 1 19:53:01 UTC 2020': type('number.integer').describe(''),
            }).describe(''),
            kernel_version: type({
              '5.7.7-200.fc32.x86_64': type('number.integer').describe(''),
            }).describe(''),
            os: type({ Linux: type('number.integer').describe('') }).describe(''),
            osd_objectstore: type({ bluestore: type('number.integer').describe('') }).describe(''),
            rotational: type({ '1': type('number.integer').describe('') }).describe(''),
          }).describe(''),
        }).describe(''),
        mon: type({
          count: type('number.integer').describe(''),
          features: type({
            optional: type('number.integer[]').describe(''),
            persistent: type('string[]').describe(''),
          }).describe(''),
          ipv4_addr_mons: type('number.integer').describe(''),
          ipv6_addr_mons: type('number.integer').describe(''),
          min_mon_release: type('number.integer').describe(''),
          v1_addr_mons: type('number.integer').describe(''),
          v2_addr_mons: type('number.integer').describe(''),
        }).describe(''),
        osd: type({
          cluster_network: type('boolean').describe(''),
          count: type('number.integer').describe(''),
          require_min_compat_client: type('string').describe(''),
          require_osd_release: type('string').describe(''),
        }).describe(''),
        pools: type(
          type({
            cache_mode: type('string').describe(''),
            erasure_code_profile: type('string').describe(''),
            min_size: type('number.integer').describe(''),
            pg_autoscale_mode: type('string').describe(''),
            pg_num: type('number.integer').describe(''),
            pgp_num: type('number.integer').describe(''),
            pool: type('number.integer').describe(''),
            size: type('number.integer').describe(''),
            target_max_bytes: type('number.integer').describe(''),
            target_max_objects: type('number.integer').describe(''),
            type: type('string').describe(''),
          }),
        )
          .array()
          .describe(''),
        rbd: type({
          mirroring_by_pool: type('boolean[]').describe(''),
          num_images_by_pool: type('number.integer[]').describe(''),
          num_pools: type('number.integer').describe(''),
        }).describe(''),
        report_id: type('string').describe(''),
        report_timestamp: type('string').describe(''),
        report_version: type('number.integer').describe(''),
        rgw: type({
          count: type('number.integer').describe(''),
          frontends: type('string[]').describe(''),
          zonegroups: type('number.integer').describe(''),
          zones: type('number.integer').describe(''),
        }).describe(''),
        services: type({ rgw: type('number.integer').describe('') }).describe(''),
        usage: type({
          pg_num: type('number.integer').describe(''),
          pools: type('number.integer').describe(''),
          total_avail_bytes: type('number.integer').describe(''),
          total_bytes: type('number.integer').describe(''),
          total_used_bytes: type('number.integer').describe(''),
        }).describe(''),
      }).describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUser = os
  .route({ method: 'GET', path: '/api/user', tags: ['User'], summary: 'Get List Of Users' })
  .output(
    type({
      email: type('string').describe('User email address'),
      enabled: type('boolean').describe('Is the user enabled?'),
      lastUpdate: type('number.integer').describe('Details last updated'),
      name: type('string').describe('User Name'),
      pwdExpirationDate: type('string').describe('Password Expiration date'),
      pwdUpdateRequired: type('boolean').describe('Is Password Update Required?'),
      roles: type('string[]').describe('User Roles'),
      username: type('string').describe('Username of the user'),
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
    type({
      'email?': 'string',
      'enabled?': 'boolean',
      'name?': 'string',
      'password?': 'string',
      'pwdExpirationDate?': 'string',
      'pwdUpdateRequired?': 'boolean',
      'roles?': 'string',
      'username?': 'string',
    }),
  )
  .output(type({}))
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
  .input(type({ 'old_password?': 'string', password: 'string', 'username?': 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserUsername = os
  .route({ method: 'GET', path: '/api/user/{username}', tags: ['User'] })
  .input(type({ username: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserUsername = os
  .route({
    method: 'PUT',
    path: '/api/user/{username}',
    tags: ['User'],
    successDescription: 'Resource updated.',
  })
  .input(
    type({
      username: type('string'),
      'email?': type('string'),
      'enabled?': type('string'),
      'name?': type('string'),
      'password?': type('string'),
      'pwdExpirationDate?': type('string'),
      'pwdUpdateRequired?': type('boolean'),
      'roles?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserUsername = os
  .route({
    method: 'DELETE',
    path: '/api/user/{username}',
    tags: ['User'],
    successStatus: 202,
    successDescription: 'Operation is still executing. Please check the task queue.',
  })
  .input(type({ username: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserUsernameChangePassword = os
  .route({
    method: 'POST',
    path: '/api/user/{username}/change_password',
    tags: ['UserChangePassword'],
    successStatus: 201,
    successDescription: 'Resource created.',
  })
  .input(
    type({ username: type('string'), new_password: type('string'), old_password: type('string') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
