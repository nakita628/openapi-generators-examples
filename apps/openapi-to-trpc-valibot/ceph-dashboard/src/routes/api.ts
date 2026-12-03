import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthCheck: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogout: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImage: t.procedure
    .input(
      v.partial(
        v.object({
          pool_name: v.string(),
          namespace: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageCloneFormatVersion: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImageDefaultFeatures: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImageTrash: t.procedure
    .input(v.partial(v.object({ pool_name: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageTrashPurge: t.procedure
    .input(v.partial(v.object({ pool_name: v.string() })))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageTrashImageIdSpec: t.procedure
    .input(v.object({ image_id_spec: v.string(), force: v.optional(v.boolean()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageTrashImageIdSpecRestore: t.procedure
    .input(v.object({ image_id_spec: v.string(), new_image_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageImageSpec: t.procedure
    .input(v.object({ image_spec: v.string(), omit_usage: v.optional(v.boolean()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockImageImageSpec: t.procedure
    .input(
      v.object({
        image_spec: v.string(),
        configuration: v.optional(v.string()),
        enable_mirror: v.optional(v.string()),
        features: v.optional(v.string()),
        force: v.optional(v.boolean(), false),
        image_mirror_mode: v.optional(v.string()),
        metadata: v.optional(v.string()),
        mirror_mode: v.optional(v.string()),
        name: v.optional(v.string()),
        primary: v.optional(v.string()),
        remove_scheduling: v.optional(v.boolean(), false),
        resync: v.optional(v.boolean(), false),
        schedule_interval: v.optional(v.string(), ''),
        schedule_level: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageImageSpec: t.procedure
    .input(v.object({ image_spec: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecCopy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecFlatten: t.procedure
    .input(v.object({ image_spec: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecMoveTrash: t.procedure
    .input(
      v.object({ image_spec: v.string(), delay: v.optional(v.pipe(v.number(), v.integer()), 0) }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnap: t.procedure
    .input(
      v.object({
        image_spec: v.string(),
        mirrorImageSnapshot: v.string(),
        snapshot_name: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockImageImageSpecSnapSnapshotName: t.procedure
    .input(
      v.object({
        image_spec: v.string(),
        snapshot_name: v.string(),
        is_protected: v.optional(v.boolean()),
        new_snap_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageImageSpecSnapSnapshotName: t.procedure
    .input(v.object({ image_spec: v.string(), snapshot_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnapSnapshotNameClone: t.procedure
    .input(
      v.object({
        image_spec: v.string(),
        snapshot_name: v.string(),
        child_image_name: v.string(),
        child_namespace: v.optional(v.string()),
        child_pool_name: v.string(),
        clone_by_snap_id: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnapSnapshotNameRollback: t.procedure
    .input(v.object({ image_spec: v.string(), snapshot_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolName: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(v.object({ mirror_mode: v.pipe(v.string(), v.description('Mirror Mode')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringPoolPoolName: t.procedure
    .input(v.object({ pool_name: v.string(), mirror_mode: v.optional(v.string()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNameBootstrapPeer: t.procedure
    .input(v.object({ pool_name: v.string(), direction: v.string(), token: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNameBootstrapToken: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolNamePeer: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNamePeer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(v.object({ pool_name: v.string(), peer_uuid: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(v.object({ pool_name: v.string(), peer_uuid: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringSiteName: t.procedure
    .output(v.object({ site_name: v.pipe(v.string(), v.description('Site Name')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringSiteName: t.procedure
    .input(v.object({ site_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringSummary: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolNameImageNameSummary: t.procedure
    .input(v.object({ pool_name: v.string(), image_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroup: t.procedure
    .input(v.object({ pool_name: v.string(), namespace: v.optional(v.string()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        group_name: v.string(),
        namespace: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockPoolPoolNameGroupGroupName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        group_name: v.string(),
        namespace: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameImage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupNameImage: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        group_name: v.string(),
        image_name: v.string(),
        namespace: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupNameSnap: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        group_name: v.string(),
        namespace: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('snapshot id')),
            name: v.pipe(v.string(), v.description('snapshot name')),
            namespace_type: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('namespace type'),
            ),
            state: v.pipe(v.pipe(v.number(), v.integer()), v.description('snapshot state')),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameSnap: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        group_name: v.string(),
        flags: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('Snapshot creation flags (optional)'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        group_name: v.string(),
        snapshot_name: v.string(),
        namespace: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        group_name: v.string(),
        snapshot_name: v.string(),
        namespace: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameNamespace: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameNamespace: t.procedure
    .input(v.object({ pool_name: v.string(), namespace: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameNamespaceNamespace: t.procedure
    .input(v.object({ pool_name: v.string(), namespace: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfs: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCephfs: t.procedure
    .input(
      v.object({
        data_pool: v.optional(v.string()),
        metadata_pool: v.optional(v.string()),
        name: v.string(),
        service_spec: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsAuth: t.procedure
    .input(
      v.object({
        caps: v.pipe(v.string(), v.description('Path and given capabilities')),
        client_id: v.pipe(v.string(), v.description('Cephx user ID')),
        fs_name: v.pipe(v.string(), v.description('File system name')),
        root_squash: v.pipe(v.string(), v.description('File System Identifier')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirror: t.procedure
    .input(
      v.object({
        fs_name: v.pipe(v.string(), v.description('File system name')),
        token: v.pipe(v.string(), v.description('Bootstrap token')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorDaemonStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorDirectory: t.procedure
    .input(
      v.object({
        fs_name: v.pipe(v.string(), v.description('File system name')),
        path: v.pipe(v.string(), v.description('Directory path to mirror')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorDirectory: t.procedure
    .input(v.object({ fs_name: v.string(), path: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorDirectoryFsName: t.procedure
    .input(v.object({ fs_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorDisable: t.procedure
    .input(v.object({ fs_name: v.pipe(v.string(), v.description('File system name')) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorEnable: t.procedure
    .input(v.object({ fs_name: v.pipe(v.string(), v.description('File system name')) }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorToken: t.procedure
    .input(
      v.object({
        client_name: v.pipe(v.string(), v.description("Client entity's name")),
        fs_name: v.pipe(v.string(), v.description('File system name')),
        site_name: v.pipe(v.string(), v.description('Site name')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsNameCheckpoint: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(
      v.object({
        fs_name: v.string(),
        path: v.pipe(v.string(), v.description('Mirrored directory path')),
        snap_name: v.pipe(v.string(), v.description('Snapshot name')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(v.object({ fs_name: v.string(), path: v.string(), snap_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorFsNameCheckpointNow: t.procedure
    .input(
      v.object({
        fs_name: v.string(),
        path: v.pipe(v.string(), v.description('Mirrored directory path')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsNameStatus: t.procedure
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
                                sync_bytes: v.pipe(
                                  v.string(),
                                  v.description('Bytes synced so far'),
                                ),
                                sync_percent: v.pipe(
                                  v.string(),
                                  v.description('Sync completion percentage'),
                                ),
                                total_bytes: v.pipe(
                                  v.string(),
                                  v.description('Total bytes to sync'),
                                ),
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
                                sync_files: v.pipe(
                                  v.string(),
                                  v.description('Files synced so far'),
                                ),
                                sync_percent: v.pipe(
                                  v.string(),
                                  v.description('Sync completion percentage'),
                                ),
                                total_files: v.pipe(
                                  v.string(),
                                  v.description('Total files to sync'),
                                ),
                              }),
                              v.description('File sync progress'),
                            ),
                            id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Snapshot ID'),
                            ),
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
                            id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Snapshot ID'),
                            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorFsNamePeerUuid: t.procedure
    .input(v.object({ fs_name: v.string(), peer_uuid: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsRemoveName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsRename: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Existing FS Name')),
        new_name: v.pipe(v.string(), v.description('New FS Name')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotSchedule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSnapshotScheduleFs: t.procedure
    .input(
      v.object({
        fs: v.string(),
        path: v.optional(v.string()),
        recursive: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSnapshotScheduleFsPath: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotScheduleFsPathActivate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotScheduleFsPathDeactivate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot: t.procedure
    .input(
      v.object({
        fs: v.string(),
        path: v.string(),
        schedule: v.string(),
        start: v.string(),
        retention_policy: v.optional(v.string()),
        subvol: v.optional(v.string()),
        group: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolume: t.procedure
    .input(v.object({ subvol_name: v.string(), vol_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeGroup: t.procedure
    .input(v.object({ group_name: v.string(), vol_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeGroupVolName: t.procedure
    .input(v.object({ vol_name: v.string(), info: v.optional(v.boolean()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeGroupVolName: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        group_name: v.string(),
        size: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeGroupVolName: t.procedure
    .input(v.object({ vol_name: v.string(), group_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeGroupVolNameInfo: t.procedure
    .input(v.object({ vol_name: v.string(), group_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeSnapshot: t.procedure
    .input(
      v.object({
        group_name: v.optional(v.string(), ''),
        snap_name: v.string(),
        subvol_name: v.string(),
        vol_name: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeSnapshotClone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeSnapshotVolNameSubvolName: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        subvol_name: v.string(),
        group_name: v.optional(v.string()),
        info: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeSnapshotVolNameSubvolName: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        subvol_name: v.string(),
        snap_name: v.string(),
        group_name: v.optional(v.string()),
        force: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        subvol_name: v.string(),
        snap_name: v.string(),
        group_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolName: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        group_name: v.optional(v.string()),
        info: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeVolName: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        group_name: v.optional(v.string(), ''),
        size: v.pipe(v.number(), v.integer()),
        subvol_name: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeVolName: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        subvol_name: v.string(),
        group_name: v.optional(v.string()),
        retain_snapshots: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameExists: t.procedure
    .input(v.object({ vol_name: v.string(), group_name: v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameInfo: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        subvol_name: v.string(),
        group_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameSnapshotVisibility: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        subvol_name: v.string(),
        group_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeVolNameSnapshotVisibility: t.procedure
    .input(
      v.object({
        vol_name: v.string(),
        group_name: v.optional(v.string(), ''),
        subvol_name: v.string(),
        value: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsId: t.procedure
    .input(v.object({ fs_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdClientClientId: t.procedure
    .input(v.object({ fs_id: v.string(), client_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdClients: t.procedure
    .input(v.object({ fs_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdGetRootDirectory: t.procedure
    .input(v.object({ fs_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdLsDir: t.procedure
    .input(
      v.object({
        fs_id: v.string(),
        path: v.optional(v.string()),
        depth: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdMdsCounters: t.procedure
    .input(v.object({ fs_id: v.string(), counters: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdQuota: t.procedure
    .input(v.object({ fs_id: v.string(), path: v.string() }))
    .output(
      v.object({
        max_bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        max_files: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsFsIdQuota: t.procedure
    .input(
      v.object({
        fs_id: v.string(),
        max_bytes: v.optional(v.string()),
        max_files: v.optional(v.string()),
        path: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsFsIdRenamePath: t.procedure
    .input(v.object({ fs_id: v.string(), dst_path: v.string(), src_path: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdSnapshot: t.procedure
    .input(v.object({ fs_id: v.string(), name: v.optional(v.string()), path: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdSnapshot: t.procedure
    .input(v.object({ fs_id: v.string(), path: v.string(), name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdStatfs: t.procedure
    .input(v.object({ fs_id: v.string(), path: v.string() }))
    .output(
      v.object({
        bytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        files: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        subdirs: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdTree: t.procedure
    .input(v.object({ fs_id: v.string(), path: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdTree: t.procedure
    .input(v.object({ fs_id: v.string(), path: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdUnlink: t.procedure
    .input(v.object({ fs_id: v.string(), path: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdWriteToFile: t.procedure
    .input(v.object({ fs_id: v.string(), buf: v.string(), path: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCluster: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiCluster: t.procedure
    .input(v.object({ status: v.pipe(v.string(), v.description('Cluster Status')) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUpgrade: t.procedure
    .input(
      v.partial(v.object({ tags: v.boolean(), image: v.string(), show_all_versions: v.boolean() })),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClusterUpgradePause: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUpgradeResume: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClusterUpgradeStart: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUpgradeStatus: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUpgradeStop: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiClusterUser: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUserExport: t.procedure
    .input(
      v.object({
        entities: v.pipe(v.array(v.string()), v.description('List of entities to export')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClusterUserUserEntities: t.procedure
    .input(v.object({ user_entities: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConf: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterConf: t.procedure
    .input(v.object({ options: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterConf: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConfFilter: t.procedure
    .input(v.partial(v.object({ names: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConfName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClusterConfName: t.procedure
    .input(v.object({ name: v.string(), section: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrushRule: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCrushRule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrushRuleName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCrushRuleName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDaemon: t.procedure
    .input(v.partial(v.object({ daemon_types: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDaemonDaemonName: t.procedure
    .input(
      v.object({
        daemon_name: v.string(),
        action: v.optional(v.string(), ''),
        container_image: v.optional(v.string()),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiErasureCodeProfile: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiErasureCodeProfile: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiErasureCodeProfileName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiErasureCodeProfileName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatureToggles: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeedback: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFeedback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeedbackApiKey: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFeedbackApiKey: t.procedure
    .input(v.object({ api_key: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFeedbackApiKey: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGrafanaDashboards: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGrafanaUrl: t.procedure
    .output(v.object({ instance: v.pipe(v.string(), v.description('grafana instance')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrafanaValidationParams: t.procedure
    .input(v.object({ params: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareCompression: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHardwareHosts: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          sort: v.string(),
          search: v.string(),
        }),
      ),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            compression: v.pipe(
              v.object({
                compression_ratio: v.pipe(
                  v.number(),
                  v.description('Logical / physical bytes used'),
                ),
                efficiency_percent: v.pipe(v.number(), v.description('Space saved, in percent')),
                fcm_drive_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of FCM drives'),
                ),
                log_util_percent: v.pipe(
                  v.number(),
                  v.description('Logical space used, in percent'),
                ),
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
                      v.description(
                        'Components; each also carries the fields its category reports',
                      ),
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
                      v.description(
                        'Components; each also carries the fields its category reports',
                      ),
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
                      v.description(
                        'Components; each also carries the fields its category reports',
                      ),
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
                      v.description(
                        'Components; each also carries the fields its category reports',
                      ),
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
                      v.description(
                        'Components; each also carries the fields its category reports',
                      ),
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
                      v.description(
                        'Components; each also carries the fields its category reports',
                      ),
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
                      v.description(
                        'Components; each also carries the fields its category reports',
                      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareHostsHostname: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareSummary: t.procedure
    .input(v.partial(v.object({ categories: v.string(), hostname: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthFull: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetClusterCapacity: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetClusterFsid: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetTelemetryStatus: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthMinimal: t.procedure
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
                      data_pools: v.pipe(
                        v.array(v.pipe(v.number(), v.integer())),
                        v.description(''),
                      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthSnapshot: t.procedure
    .output(
      v.object({
        fsid: v.pipe(v.string(), v.description('Cluster filesystem ID')),
        fsmap: v.pipe(
          v.object({
            num_active: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of active mds'),
            ),
            num_standbys: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Standby MDS count'),
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHost: t.procedure
    .input(
      v.partial(
        v.object({
          sources: v.string(),
          facts: v.boolean(),
          offset: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
          include_service_instances: v.boolean(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHost: t.procedure
    .input(
      v.object({
        addr: v.optional(v.pipe(v.string(), v.description('Network Address'))),
        hostname: v.pipe(v.string(), v.description('Hostname')),
        labels: v.optional(v.pipe(v.array(v.string()), v.description('Host Labels'))),
        status: v.optional(v.pipe(v.string(), v.description('Host Status'))),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostname: t.procedure
    .input(v.object({ hostname: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiHostHostname: t.procedure
    .input(
      v.object({
        hostname: v.string(),
        drain: v.pipe(v.optional(v.boolean(), false), v.description('Drain Host')),
        force: v.pipe(v.optional(v.boolean(), false), v.description('Force Enter Maintenance')),
        labels: v.optional(v.pipe(v.array(v.string()), v.description('Host Labels'))),
        maintenance: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enter/Exit Maintenance'),
        ),
        update_labels: v.pipe(v.optional(v.boolean(), false), v.description('Update Labels')),
      }),
    )
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiHostHostname: t.procedure
    .input(v.object({ hostname: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameDaemons: t.procedure
    .input(v.object({ hostname: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameDevices: t.procedure
    .input(v.object({ hostname: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHostHostnameIdentifyDevice: t.procedure
    .input(v.object({ hostname: v.string(), device: v.string(), duration: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameInventory: t.procedure
    .input(v.object({ hostname: v.string(), refresh: v.optional(v.string()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameSmart: t.procedure
    .input(v.object({ hostname: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiDiscoveryauth: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIscsiDiscoveryauth: t.procedure
    .input(
      v.object({
        user: v.string(),
        password: v.string(),
        mutual_user: v.string(),
        mutual_password: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiTarget: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIscsiTarget: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiTargetTargetIqn: t.procedure
    .input(v.object({ target_iqn: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIscsiTargetTargetIqn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIscsiTargetTargetIqn: t.procedure
    .input(v.object({ target_iqn: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsAll: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLokiLabelNameValues: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLokiLabels: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLokiQuery: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLokiQueryRange: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMgrModule: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModuleModuleName: t.procedure
    .input(v.object({ module_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMgrModuleModuleName: t.procedure
    .input(v.object({ module_name: v.string(), config: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMgrModuleModuleNameDisable: t.procedure
    .input(v.object({ module_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMgrModuleModuleNameEnable: t.procedure
    .input(
      v.object({
        module_name: v.string(),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Force enablement when not all mgr daemons support the module'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModuleModuleNameOptions: t.procedure
    .input(v.object({ module_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitor: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMotd: t.procedure
    .input(v.object({ expires: v.string(), message: v.string(), severity: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMotdClear: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMultiClusterAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterCheckTokenStatus: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiMultiClusterDeleteClusterClusterNameClusterUser: t.procedure
    .input(v.object({ cluster_name: v.string(), cluster_user: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMultiClusterEditCluster: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterGetConfig: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMultiClusterGetPrometheusApiUrl: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiMultiClusterReconnectCluster: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterSecurityConfig: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiMultiClusterSetConfig: t.procedure
    .input(v.object({ config: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaCluster: t.procedure
    .input(v.partial(v.object({ info: v.boolean() })))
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
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of daemons'),
                  ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNfsGaneshaCluster: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaClusterClusterId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNfsGaneshaClusterClusterId: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaExport: t.procedure
    .input(v.partial(v.object({ cluster_id: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNfsGaneshaExport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaExportClusterIdExportId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        export_id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(v.object({ cluster_id: v.string(), export_id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGateway: t.procedure
    .input(
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayGroup: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiNvmeofGatewayIoStats: t.procedure
    .input(
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Enable IO statistics collection')),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayListenerInfoNqn: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayLogLevel: t.procedure
    .input(
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayLogLevel: t.procedure
    .input(
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        log_level: v.pipe(v.string(), v.description('Log level')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayRefreshNetwork: t.procedure
    .input(
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        nqn: v.pipe(v.optional(v.string(), ''), v.description('NVMeoF subsystem NQN')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayStats: t.procedure
    .input(
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayThreadStats: t.procedure
    .input(
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayVersion: t.procedure
    .input(
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSpdkLogLevel: t.procedure
    .input(
      v.partial(
        v.object({
          all_log_flags: v.boolean(),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSpdkLogLevel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSpdkLogLevelDisable: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystem: t.procedure
    .input(
      v.partial(
        v.object({
          nqn: v.string(),
          serial_number: v.string(),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystem: t.procedure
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
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        use_group_config_network_masks: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqn: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqn: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        force: v.optional(v.boolean()),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnChangeKey: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        dhchap_key: v.pipe(v.string(), v.description('Subsystem DH-HMAC-CHAP key')),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnConnection: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnHost: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnHost: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        dhchap_controller_key: v.optional(v.string()),
        dhchap_key: v.optional(v.string()),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        host_nqn: v.pipe(v.string(), v.description('NVMeoF host NQN. Use "*" to allow any host.')),
        psk: v.optional(v.string()),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnHostHostNqn: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        host_nqn: v.string(),
        force: v.optional(v.boolean()),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
        keep_connections: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        host_nqn: v.string(),
        dhchap_controller_key: v.pipe(
          v.string(),
          v.description('Host DH-HMAC-CHAP controller key'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnChangeKey: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        host_nqn: v.string(),
        dhchap_key: v.pipe(v.string(), v.description('Host DH-HMAC-CHAP key')),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnDelControllerKey: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        host_nqn: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnDelKey: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        host_nqn: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnListener: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnListener: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        adrfam: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('NVMeoF address family (0 - IPv4, 1 - IPv6)'),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow contradiction in security with existing listeners'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        host_name: v.pipe(v.string(), v.description('NVMeoF hostname')),
        secure: v.pipe(v.optional(v.boolean(), false), v.description('Use a secure channel')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.pipe(v.string(), v.description('NVMeoF transport address')),
        trsvcid: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('NVMeoF transport service port')),
        ),
        verify_host_name: v.pipe(
          v.optional(v.boolean(), false),
          v.description("Fail if the host name doesn't match the gateway's host name"),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        host_name: v.string(),
        traddr: v.string(),
        trsvcid: v.pipe(v.number(), v.integer()),
        adrfam: v.optional(v.pipe(v.number(), v.integer())),
        force: v.optional(v.boolean()),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespace: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.optional(v.string()),
        uuid: v.optional(v.string()),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnNamespace: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        block_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 512),
          v.description('NVMeoF namespace block size'),
        ),
        create_image: v.pipe(v.optional(v.boolean(), false), v.description('Create RBD image')),
        disable_auto_resize: v.pipe(
          v.optional(v.string(), 'false'),
          v.description('Disable auto resize'),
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
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Force create namespace even it image is used by other namespace'),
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
        no_auto_visible: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Namespace will be visible only for the allowed hosts'),
        ),
        nsid: v.optional(v.pipe(v.string(), v.description('Namespace ID'))),
        rados_namespace: v.optional(v.pipe(v.string(), v.description('RADOS namespace name'))),
        rbd_data_pool: v.optional(v.pipe(v.string(), v.description('RBD data pool name'))),
        rbd_image_name: v.pipe(v.string(), v.description('RBD image name')),
        rbd_image_size: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('RBD image size')),
        ),
        rbd_pool: v.pipe(v.optional(v.string(), 'rbd'), v.description('RBD pool name')),
        read_only: v.pipe(v.optional(v.string(), 'false'), v.description('Read only namespace')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Deprecated. Use `rbd_image_size` instead'),
          ),
        ),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        trash_image: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Trash the RBD image when namespace is removed'),
        ),
        uuid: v.optional(v.pipe(v.string(), v.description('UUID'))),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceListHosts: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.optional(v.string()),
        uuid: v.optional(v.string()),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceListLocations: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.optional(v.string()),
        uuid: v.optional(v.string()),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        force: v.optional(v.string()),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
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
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        trash_image: v.optional(
          v.pipe(v.boolean(), v.description('Trash RBD image after removing namespace')),
        ),
        w_mbytes_per_second: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Write MB/s')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidAddHost: t.procedure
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
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        load_balancing_group: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Load balancing group')),
        ),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLocation: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        location: v.pipe(v.string(), v.description('Gateway location for namespace')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        auto_visible: v.pipe(v.boolean(), v.description('True if visible to all hosts')),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('True if visible to all hosts'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidDelHost: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        host_nqn: v.pipe(v.string(), v.description('NVMeoF host NQN. Use "*" to allow any host.')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceNsidIoStats: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.string()),
        server_address: v.optional(v.string()),
        traddr: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidRefreshSize: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidResize: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        rbd_image_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('RBD image size')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize: t.procedure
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
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetQos: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Set QOS limits even if they were changed by RBD'),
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
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        w_mbytes_per_second: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Write MB/s')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        rbd_trash_image_on_delete: v.pipe(v.boolean(), v.description('True if active')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidUnpin: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        nsid: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks: t.procedure
    .input(
      v.object({
        nqn: v.string(),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        use_group_config_network_masks: v.pipe(
          v.boolean(),
          v.description('Enable or disable the group config network mask'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsd: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsd: t.procedure
    .input(v.object({ data: v.string(), method: v.string(), tracking_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdFlags: t.procedure
    .output(v.object({ list_of_flags: v.pipe(v.array(v.string()), v.description('')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdFlags: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdFlagsIndividual: t.procedure
    .output(
      v.object({
        flags: v.pipe(v.array(v.string()), v.description('List of active flags')),
        osd: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSD ID')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdFlagsIndividual: t.procedure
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
        ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of updated OSDs'),
        ),
        removed: v.pipe(v.array(v.string()), v.description('List of removed flags')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSafeToDelete: t.procedure
    .input(v.object({ svc_ids: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSafeToDestroy: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSettings: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOsdSvcId: t.procedure
    .input(v.object({ svc_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdSvcId: t.procedure
    .input(v.object({ svc_id: v.string(), device_class: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOsdSvcId: t.procedure
    .input(
      v.object({
        svc_id: v.string(),
        preserve_id: v.optional(v.string()),
        force: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdDestroy: t.procedure
    .input(v.object({ svc_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdDevices: t.procedure
    .input(v.object({ svc_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdHistogram: t.procedure
    .input(v.object({ svc_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdSvcIdMark: t.procedure
    .input(v.object({ svc_id: v.string(), action: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdPurge: t.procedure
    .input(v.object({ svc_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdReweight: t.procedure
    .input(v.object({ svc_id: v.string(), weight: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdScrub: t.procedure
    .input(v.object({ svc_id: v.string(), deep: v.optional(v.boolean()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdSmart: t.procedure
    .input(v.object({ svc_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCounters: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMdsServiceId: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMgrServiceId: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMonServiceId: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersOsdServiceId: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersRbdMirrorServiceId: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersRgwServiceId: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersTcmuRunnerServiceId: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPool: t.procedure
    .input(v.partial(v.object({ attrs: v.string(), stats: v.boolean() })))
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
            cache_target_full_ratio_micro: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(''),
            ),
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
            min_read_recency_for_promote: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(''),
            ),
            min_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
            min_write_recency_for_promote: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(''),
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPool: t.procedure
    .input(v.object({ pool: v.optional(v.string(), 'rbd-mirror') }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPoolPoolName: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        attrs: v.optional(v.string()),
        stats: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPoolPoolName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPoolPoolName: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPoolPoolNameConfiguration: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPoolPoolNameMigrate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheus: t.procedure
    .input(v.partial(v.object({ cluster_filter: v.boolean() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusAlertgroup: t.procedure
    .input(v.partial(v.object({ cluster_filter: v.boolean() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusData: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPrometheusNotifications: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPrometheusPrometheusQueryData: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPrometheusRemoveRemoteWrite: t.procedure
    .input(v.object({ url: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusRules: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPrometheusSetRemoteWrite: t.procedure
    .input(v.object({ remote_write_allowed_metrics: v.string(), remote_write_url: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPrometheusSilence: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiPrometheusSilenceSId: t.procedure
    .input(v.object({ s_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusSilences: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwAccounts: t.procedure
    .input(v.partial(v.object({ daemon_name: v.string(), detailed: v.boolean() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccounts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsExists: t.procedure
    .input(v.object({ account_name: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountId: t.procedure
    .input(v.object({ account_id: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountId: t.procedure
    .input(v.object({ account_id: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdQuota: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdQuotaStatus: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        quota_status: v.pipe(v.string(), v.description('Quota status')),
        quota_type: v.pipe(v.string(), v.description('Quota type')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRoles: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        max_session_duration: v.string(),
        role_name: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        role_assume_policy_doc: v.optional(v.string(), ''),
        role_name: v.optional(v.string(), ''),
        role_path: v.optional(v.string(), ''),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleName: t.procedure
    .input(v.object({ role_name: v.string(), account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountIdRolesRoleName: t.procedure
    .input(v.object({ role_name: v.string(), account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleNamePolicy: t.procedure
    .input(v.object({ role_name: v.string(), account_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccountsAccountIdRolesRoleNamePolicy: t.procedure
    .input(
      v.object({
        role_name: v.string(),
        account_id: v.string(),
        policy_doc: v.pipe(v.string(), v.description('Policy document JSON')),
        policy_name: v.pipe(v.string(), v.description('Policy name')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName: t.procedure
    .input(v.object({ role_name: v.string(), policy_name: v.string(), account_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName: t.procedure
    .input(v.object({ role_name: v.string(), policy_name: v.string(), account_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucket: t.procedure
    .input(v.partial(v.object({ stats: v.boolean(), daemon_name: v.string(), uid: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwBucket: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketDeleteEncryption: t.procedure
    .input(
      v.object({
        bucket_name: v.string(),
        daemon_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketGetEncryption: t.procedure
    .input(
      v.object({
        bucket_name: v.string(),
        daemon_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketGetEncryptionConfig: t.procedure
    .input(v.partial(v.object({ daemon_name: v.string(), owner: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketLifecycle: t.procedure
    .input(
      v.partial(
        v.object({
          bucket_name: v.string(),
          daemon_name: v.string(),
          owner: v.string(),
          tenant: v.string(),
        }),
      ),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketLifecycle: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketNotification: t.procedure
    .input(
      v.object({
        bucket_name: v.string(),
        daemon_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketNotification: t.procedure
    .input(
      v.object({
        bucket_name: v.string(),
        daemon_name: v.optional(v.string()),
        notification: v.optional(v.string(), ''),
        owner: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketNotification: t.procedure
    .input(
      v.object({
        bucket_name: v.string(),
        notification_id: v.string(),
        daemon_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketRatelimit: t.procedure
    .input(v.partial(v.object({ daemon_name: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketSetEncryptionConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketBucket: t.procedure
    .input(v.object({ bucket: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketBucket: t.procedure
    .input(
      v.object({
        bucket: v.string(),
        bucket_id: v.string(),
        bucket_policy: v.optional(v.string()),
        canned_acl: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
        encryption_state: v.optional(v.string(), 'false'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketBucket: t.procedure
    .input(v.object({ bucket: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketUidRatelimit: t.procedure
    .input(v.object({ uid: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketUidRatelimit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwDaemon: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwDaemonSetMultisiteConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwDaemonSvcId: t.procedure
    .input(v.object({ svc_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncFlow: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId: t.procedure
    .input(
      v.object({
        flow_id: v.string(),
        flow_type: v.string(),
        group_id: v.string(),
        source_zone: v.optional(v.string()),
        destination_zone: v.optional(v.string()),
        zones: v.optional(v.string()),
        bucket_name: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncPipe: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncPipeGroupIdPipeId: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        pipe_id: v.string(),
        source_zones: v.optional(v.string()),
        destination_zones: v.optional(v.string()),
        bucket_name: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          bucket_name: v.string(),
          zonegroup_name: v.string(),
          all_policy: v.string(),
          daemon_name: v.string(),
        }),
      ),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncPolicyGroup: t.procedure
    .input(
      v.object({
        bucket_name: v.optional(v.string(), ''),
        daemon_name: v.optional(v.string(), ''),
        group_id: v.string(),
        status: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwMultisiteSyncPolicyGroup: t.procedure
    .input(
      v.object({
        bucket_name: v.optional(v.string(), ''),
        daemon_name: v.optional(v.string(), ''),
        group_id: v.string(),
        status: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncPolicyGroupGroupId: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        bucket_name: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncPolicyGroupGroupId: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        bucket_name: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncStatus: t.procedure
    .input(v.partial(v.object({ daemon_name: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealm: t.procedure
    .input(v.partial(v.object({ replicable: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwRealm: t.procedure
    .input(v.object({ default: v.string(), realm_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmGetAllRealmsInfo: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwRealmGetRealmTokens: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwRealmImportRealmToken: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmRealmName: t.procedure
    .input(v.object({ realm_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwRealmRealmName: t.procedure
    .input(
      v.object({
        realm_name: v.string(),
        default: v.optional(v.string(), ''),
        new_realm_name: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwRealmRealmName: t.procedure
    .input(v.object({ realm_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwSite: t.procedure
    .input(v.partial(v.object({ query: v.string(), daemon_name: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwTopic: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwTopic: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwTopicKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwTopicKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUser: t.procedure
    .input(v.partial(v.object({ daemon_name: v.string(), detailed: v.boolean() })))
    .output(
      v.object({ list_of_users: v.pipe(v.array(v.string()), v.description('list of rgw users')) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserGetEmails: t.procedure
    .input(v.partial(v.object({ daemon_name: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserRatelimit: t.procedure
    .input(v.partial(v.object({ daemon_name: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUid: t.procedure
    .input(
      v.object({
        uid: v.string(),
        daemon_name: v.optional(v.string()),
        stats: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUid: t.procedure
    .input(v.object({ uid: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidCapability: t.procedure
    .input(
      v.object({
        uid: v.string(),
        daemon_name: v.optional(v.string()),
        perm: v.string(),
        type: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidCapability: t.procedure
    .input(
      v.object({
        uid: v.string(),
        type: v.string(),
        perm: v.string(),
        daemon_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidKey: t.procedure
    .input(
      v.object({
        uid: v.string(),
        access_key: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
        generate_key: v.optional(v.string(), 'true'),
        key_type: v.optional(v.string(), 's3'),
        secret_key: v.optional(v.string()),
        subuser: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidKey: t.procedure
    .input(
      v.object({
        uid: v.string(),
        key_type: v.optional(v.string()),
        subuser: v.optional(v.string()),
        access_key: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUidQuota: t.procedure
    .input(v.object({ uid: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUidQuota: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUidRatelimit: t.procedure
    .input(v.object({ uid: v.string(), daemon_name: v.optional(v.string()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUidRatelimit: t.procedure
    .input(
      v.object({
        uid: v.string(),
        daemon_name: v.optional(v.string()),
        enabled: v.optional(v.boolean(), false),
        max_read_bytes: v.optional(v.pipe(v.number(), v.integer()), 0),
        max_read_ops: v.optional(v.pipe(v.number(), v.integer()), 0),
        max_write_bytes: v.optional(v.pipe(v.number(), v.integer()), 0),
        max_write_ops: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidSubuser: t.procedure
    .input(
      v.object({
        uid: v.string(),
        access: v.string(),
        access_key: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
        generate_secret: v.optional(v.string(), 'true'),
        key_type: v.optional(v.string(), 's3'),
        secret_key: v.optional(v.string()),
        subuser: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidSubuserSubuser: t.procedure
    .input(
      v.object({
        uid: v.string(),
        subuser: v.string(),
        purge_keys: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZone: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwZone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneCreateSystemUser: t.procedure
    .input(v.object({ userName: v.string(), zoneName: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneGetAllZonesInfo: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZoneGetPoolNames: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZoneGetUserList: t.procedure
    .input(v.partial(v.object({ zoneName: v.string(), realmName: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneStorageClass: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwZoneStorageClass: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneZoneName: t.procedure
    .input(v.object({ zone_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneZoneName: t.procedure
    .input(
      v.object({
        zone_name: v.string(),
        access_key: v.optional(v.string(), ''),
        compression: v.optional(v.string(), ''),
        data_extra_pool: v.optional(v.string(), ''),
        data_pool: v.optional(v.string(), ''),
        data_pool_class: v.optional(v.string(), ''),
        default: v.optional(v.string(), ''),
        index_pool: v.optional(v.string(), ''),
        master: v.optional(v.string(), ''),
        new_zone_name: v.string(),
        placement_target: v.optional(v.string(), ''),
        secret_key: v.optional(v.string(), ''),
        storage_class: v.optional(v.string(), ''),
        sync_from: v.optional(v.string(), ''),
        sync_from_all: v.optional(v.string(), ''),
        sync_from_rm: v.optional(v.string(), ''),
        tier_type: v.optional(v.string(), ''),
        zone_endpoints: v.optional(v.string(), ''),
        zonegroup_name: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZoneZoneName: t.procedure
    .input(
      v.object({
        zone_name: v.string(),
        delete_pools: v.string(),
        pools: v.optional(v.string()),
        zonegroup_name: v.optional(v.string()),
        realm_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroup: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwZonegroup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupGetAllZonegroupsInfo: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId: t.procedure
    .input(v.object({ placement_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZonegroupStorageClass: t.procedure
    .input(v.object({ placement_targets: v.optional(v.string()), zone_group: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwZonegroupStorageClass: t.procedure
    .input(v.object({ placement_targets: v.optional(v.string()), zone_group: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZonegroupStorageClassPlacementIdStorageClass: t.procedure
    .input(
      v.object({
        placement_id: v.string(),
        storage_class: v.string(),
        zone_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupZonegroupName: t.procedure
    .input(v.object({ zonegroup_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZonegroupZonegroupName: t.procedure
    .input(
      v.object({
        zonegroup_name: v.string(),
        add_zones: v.optional(v.string()),
        default: v.optional(v.string(), ''),
        master: v.optional(v.string(), ''),
        new_zonegroup_name: v.string(),
        placement_targets: v.optional(v.string()),
        realm_name: v.string(),
        remove_zones: v.optional(v.string()),
        zonegroup_endpoints: v.optional(v.string(), ''),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZonegroupZonegroupName: t.procedure
    .input(
      v.object({
        zonegroup_name: v.string(),
        delete_pools: v.string(),
        pools: v.optional(v.string()),
        realm_name: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRole: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRole: t.procedure
    .input(
      v.partial(
        v.object({ description: v.string(), name: v.string(), scopes_permissions: v.string() }),
      ),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRoleName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRoleName: t.procedure
    .input(
      v.object({
        name: v.string(),
        description: v.optional(v.string()),
        scopes_permissions: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRoleName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRoleNameClone: t.procedure
    .input(v.object({ name: v.string(), new_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiService: t.procedure
    .input(
      v.partial(
        v.object({
          service_name: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiService: t.procedure
    .input(v.object({ service_name: v.string(), service_spec: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificate: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.string(),
          scope: v.string(),
          service_type: v.string(),
          include_cephadm_signed: v.boolean(),
        }),
      ),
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
            scope: v.pipe(
              v.string(),
              v.description('Certificate scope (SERVICE, HOST, or GLOBAL)'),
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificateRootCa: t.procedure
    .output(
      v.object({
        certificate: v.pipe(v.string(), v.description('Root CA certificate in PEM format')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificateServiceName: t.procedure
    .input(v.object({ service_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceKnownTypes: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServiceServiceName: t.procedure
    .input(v.object({ service_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServiceServiceName: t.procedure
    .input(v.object({ service_name: v.string(), service_spec: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServiceServiceName: t.procedure
    .input(v.object({ service_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceServiceNameDaemons: t.procedure
    .input(v.object({ service_name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettings: t.procedure
    .input(v.partial(v.object({ names: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSettings: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSettingsName: t.procedure
    .input(v.object({ name: v.string(), value: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSettingsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbCluster: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbCluster: t.procedure
    .input(v.object({ cluster_resource: v.pipe(v.string(), v.description('cluster_resource')) }))
    .output(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              resource: v.pipe(
                v.object({
                  auth_mode: v.pipe(
                    v.string(),
                    v.description("Either 'active-directory' or 'user'"),
                  ),
                  cluster_id: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the cluster'),
                  ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbClusterClusterId: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbClusterClusterId: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbJoinauth: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbJoinauth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbJoinauthAuthId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbJoinauthAuthId: t.procedure
    .input(v.object({ auth_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbShare: t.procedure
    .input(v.partial(v.object({ cluster_id: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbShare: t.procedure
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
                  cluster_id: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the cluster'),
                  ),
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
                  readonly: v.pipe(
                    v.boolean(),
                    v.description('Indicates if the share is read-only'),
                  ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSmbShareQos: t.procedure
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
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Max read delay in seconds (0-300)'),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbShareClusterIdShareId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbShareClusterIdShareId: t.procedure
    .input(v.object({ cluster_id: v.string(), share_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbUsersgroups: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbUsersgroups: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbUsersgroupsUsersGroupsId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbUsersgroupsUsersGroupsId: t.procedure
    .input(v.object({ users_groups_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSummary: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTask: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTelemetry: t.procedure
    .input(
      v.object({ enable: v.optional(v.boolean(), true), license_name: v.optional(v.string()) }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTelemetryReport: t.procedure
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
                      v.object({
                        Linux: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                      }),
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
                      v.object({
                        Linux: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                      }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserValidatePassword: t.procedure
    .input(
      v.object({
        old_password: v.optional(v.string()),
        password: v.string(),
        username: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        email: v.optional(v.string()),
        enabled: v.optional(v.string()),
        name: v.optional(v.string()),
        password: v.optional(v.string()),
        pwdExpirationDate: v.optional(v.string()),
        pwdUpdateRequired: v.optional(v.boolean(), false),
        roles: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUsernameChangePassword: t.procedure
    .input(v.object({ username: v.string(), new_password: v.string(), old_password: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
