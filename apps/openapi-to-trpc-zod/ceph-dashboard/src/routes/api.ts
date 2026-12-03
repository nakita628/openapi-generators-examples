import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthCheck: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogout: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImage: t.procedure
    .input(
      z.object({
        pool_name: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageCloneFormatVersion: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImageDefaultFeatures: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImageTrash: t.procedure
    .input(z.object({ pool_name: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
          status: z.int().meta({ description: '' }).exactOptional(),
          value: z.array(z.string()).meta({ description: '' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageTrashPurge: t.procedure
    .input(z.object({ pool_name: z.string().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageTrashImageIdSpec: t.procedure
    .input(z.object({ image_id_spec: z.string(), force: z.boolean().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageTrashImageIdSpecRestore: t.procedure
    .input(z.object({ image_id_spec: z.string(), new_image_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageImageSpec: t.procedure
    .input(z.object({ image_spec: z.string(), omit_usage: z.boolean().exactOptional() }))
    .output(
      z.array(
        z.object({
          pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
          value: z.array(z.string()).meta({ description: '' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockImageImageSpec: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageImageSpec: t.procedure
    .input(z.object({ image_spec: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecCopy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecFlatten: t.procedure
    .input(z.object({ image_spec: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecMoveTrash: t.procedure
    .input(z.object({ image_spec: z.string(), delay: z.int().default(0).exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnap: t.procedure
    .input(
      z.object({
        image_spec: z.string(),
        mirrorImageSnapshot: z.string(),
        snapshot_name: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockImageImageSpecSnapSnapshotName: t.procedure
    .input(
      z.object({
        image_spec: z.string(),
        snapshot_name: z.string(),
        is_protected: z.boolean().exactOptional(),
        new_snap_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageImageSpecSnapSnapshotName: t.procedure
    .input(z.object({ image_spec: z.string(), snapshot_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnapSnapshotNameClone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnapSnapshotNameRollback: t.procedure
    .input(z.object({ image_spec: z.string(), snapshot_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolName: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(z.object({ mirror_mode: z.string().meta({ description: 'Mirror Mode' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringPoolPoolName: t.procedure
    .input(z.object({ pool_name: z.string(), mirror_mode: z.string().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNameBootstrapPeer: t.procedure
    .input(z.object({ pool_name: z.string(), direction: z.string(), token: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNameBootstrapToken: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolNamePeer: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNamePeer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(z.object({ pool_name: z.string(), peer_uuid: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(z.object({ pool_name: z.string(), peer_uuid: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringSiteName: t.procedure
    .output(z.object({ site_name: z.string().meta({ description: 'Site Name' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringSiteName: t.procedure
    .input(z.object({ site_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringSummary: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolNameImageNameSummary: t.procedure
    .input(z.object({ pool_name: z.string(), image_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroup: t.procedure
    .input(z.object({ pool_name: z.string(), namespace: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          group: z.string().meta({ description: 'group name' }).exactOptional(),
          num_images: z.int().meta({ description: '' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        group_name: z.string(),
        namespace: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        images: z
          .array(z.object({}))
          .meta({
            description: 'List of images in the group with their pool, namespace, and name',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockPoolPoolNameGroupGroupName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        group_name: z.string(),
        namespace: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameImage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupNameImage: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        group_name: z.string(),
        image_name: z.string(),
        namespace: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupNameSnap: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        group_name: z.string(),
        namespace: z.string().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameSnap: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        group_name: z.string(),
        snapshot_name: z.string(),
        namespace: z.string().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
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
        new_snap_name: z
          .string()
          .meta({ description: 'New name for the snapshot' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        group_name: z.string(),
        snapshot_name: z.string(),
        namespace: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameNamespace: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameNamespace: t.procedure
    .input(z.object({ pool_name: z.string(), namespace: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameNamespaceNamespace: t.procedure
    .input(z.object({ pool_name: z.string(), namespace: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfs: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCephfs: t.procedure
    .input(
      z.object({
        data_pool: z.string().exactOptional(),
        metadata_pool: z.string().exactOptional(),
        name: z.string(),
        service_spec: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsAuth: t.procedure
    .input(
      z.object({
        caps: z.string().meta({ description: 'Path and given capabilities' }),
        client_id: z.string().meta({ description: 'Cephx user ID' }),
        fs_name: z.string().meta({ description: 'File system name' }),
        root_squash: z.string().meta({ description: 'File System Identifier' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirror: t.procedure
    .input(
      z.object({
        fs_name: z.string().meta({ description: 'File system name' }),
        token: z.string().meta({ description: 'Bootstrap token' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorDaemonStatus: t.procedure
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
                          recovery_count: z
                            .int()
                            .meta({ description: 'Number of peer recoveries' }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorDirectory: t.procedure
    .input(
      z.object({
        fs_name: z.string().meta({ description: 'File system name' }),
        path: z.string().meta({ description: 'Directory path to mirror' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorDirectory: t.procedure
    .input(z.object({ fs_name: z.string(), path: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorDirectoryFsName: t.procedure
    .input(z.object({ fs_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorDisable: t.procedure
    .input(z.object({ fs_name: z.string().meta({ description: 'File system name' }) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorEnable: t.procedure
    .input(z.object({ fs_name: z.string().meta({ description: 'File system name' }) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorToken: t.procedure
    .input(
      z.object({
        client_name: z.string().meta({ description: "Client entity's name" }),
        fs_name: z.string().meta({ description: 'File system name' }),
        site_name: z.string().meta({ description: 'Site name' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsNameCheckpoint: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(
      z.object({
        fs_name: z.string(),
        path: z.string().meta({ description: 'Mirrored directory path' }),
        snap_name: z.string().meta({ description: 'Snapshot name' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(z.object({ fs_name: z.string(), path: z.string(), snap_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorFsNameCheckpointNow: t.procedure
    .input(
      z.object({
        fs_name: z.string(),
        path: z.string().meta({ description: 'Mirrored directory path' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsNameStatus: t.procedure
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
                                total_bytes: z
                                  .string()
                                  .meta({ description: 'Total bytes to sync' }),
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
                              .meta({
                                description: 'Estimated time remaining for the current sync',
                              }),
                            files: z
                              .object({
                                sync_files: z.string().meta({ description: 'Files synced so far' }),
                                sync_percent: z
                                  .string()
                                  .meta({ description: 'Sync completion percentage' }),
                                total_files: z
                                  .string()
                                  .meta({ description: 'Total files to sync' }),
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
                            sync_duration: z
                              .string()
                              .meta({ description: 'Snapshot sync duration' }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorFsNamePeerUuid: t.procedure
    .input(z.object({ fs_name: z.string(), peer_uuid: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsRemoveName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsRename: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Existing FS Name' }),
        new_name: z.string().meta({ description: 'New FS Name' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotSchedule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSnapshotScheduleFs: t.procedure
    .input(
      z.object({
        fs: z.string(),
        path: z.string().exactOptional(),
        recursive: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSnapshotScheduleFsPath: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotScheduleFsPathActivate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotScheduleFsPathDeactivate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot: t.procedure
    .input(
      z.object({
        fs: z.string(),
        path: z.string(),
        schedule: z.string(),
        start: z.string(),
        retention_policy: z.string().exactOptional(),
        subvol: z.string().exactOptional(),
        group: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolume: t.procedure
    .input(z.object({ subvol_name: z.string(), vol_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeGroup: t.procedure
    .input(z.object({ group_name: z.string(), vol_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeGroupVolName: t.procedure
    .input(z.object({ vol_name: z.string(), info: z.boolean().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeGroupVolName: t.procedure
    .input(z.object({ vol_name: z.string(), group_name: z.string(), size: z.int() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeGroupVolName: t.procedure
    .input(z.object({ vol_name: z.string(), group_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeGroupVolNameInfo: t.procedure
    .input(z.object({ vol_name: z.string(), group_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeSnapshot: t.procedure
    .input(
      z.object({
        group_name: z.string().default('').exactOptional(),
        snap_name: z.string(),
        subvol_name: z.string(),
        vol_name: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeSnapshotClone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeSnapshotVolNameSubvolName: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        subvol_name: z.string(),
        group_name: z.string().exactOptional(),
        info: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeSnapshotVolNameSubvolName: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        subvol_name: z.string(),
        snap_name: z.string(),
        group_name: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        subvol_name: z.string(),
        snap_name: z.string(),
        group_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolName: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        group_name: z.string().exactOptional(),
        info: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeVolName: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        group_name: z.string().default('').exactOptional(),
        size: z.int(),
        subvol_name: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeVolName: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        subvol_name: z.string(),
        group_name: z.string().exactOptional(),
        retain_snapshots: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameExists: t.procedure
    .input(z.object({ vol_name: z.string(), group_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameInfo: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        subvol_name: z.string(),
        group_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameSnapshotVisibility: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        subvol_name: z.string(),
        group_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeVolNameSnapshotVisibility: t.procedure
    .input(
      z.object({
        vol_name: z.string(),
        group_name: z.string().default('').exactOptional(),
        subvol_name: z.string(),
        value: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsId: t.procedure
    .input(z.object({ fs_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdClientClientId: t.procedure
    .input(z.object({ fs_id: z.string(), client_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdClients: t.procedure
    .input(z.object({ fs_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdGetRootDirectory: t.procedure
    .input(z.object({ fs_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdLsDir: t.procedure
    .input(
      z.object({
        fs_id: z.string(),
        path: z.string().exactOptional(),
        depth: z.int().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdMdsCounters: t.procedure
    .input(z.object({ fs_id: z.string(), counters: z.int().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdQuota: t.procedure
    .input(z.object({ fs_id: z.string(), path: z.string() }))
    .output(
      z.object({
        max_bytes: z.int().meta({ description: '' }),
        max_files: z.int().meta({ description: '' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsFsIdQuota: t.procedure
    .input(
      z.object({
        fs_id: z.string(),
        max_bytes: z.string().exactOptional(),
        max_files: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsFsIdRenamePath: t.procedure
    .input(z.object({ fs_id: z.string(), dst_path: z.string(), src_path: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdSnapshot: t.procedure
    .input(z.object({ fs_id: z.string(), name: z.string().exactOptional(), path: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdSnapshot: t.procedure
    .input(z.object({ fs_id: z.string(), path: z.string(), name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdStatfs: t.procedure
    .input(z.object({ fs_id: z.string(), path: z.string() }))
    .output(
      z.object({
        bytes: z.int().meta({ description: '' }),
        files: z.int().meta({ description: '' }),
        subdirs: z.int().meta({ description: '' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdTree: t.procedure
    .input(z.object({ fs_id: z.string(), path: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdTree: t.procedure
    .input(z.object({ fs_id: z.string(), path: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdUnlink: t.procedure
    .input(z.object({ fs_id: z.string(), path: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdWriteToFile: t.procedure
    .input(z.object({ fs_id: z.string(), buf: z.string(), path: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCluster: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiCluster: t.procedure
    .input(z.object({ status: z.string().meta({ description: 'Cluster Status' }) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUpgrade: t.procedure
    .input(
      z.object({
        tags: z.boolean().exactOptional(),
        image: z.string().exactOptional(),
        show_all_versions: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClusterUpgradePause: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUpgradeResume: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClusterUpgradeStart: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUpgradeStatus: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUpgradeStop: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiClusterUser: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUserExport: t.procedure
    .input(
      z.object({
        entities: z.array(z.string()).meta({ description: 'List of entities to export' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClusterUserUserEntities: t.procedure
    .input(z.object({ user_entities: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConf: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterConf: t.procedure
    .input(z.object({ options: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterConf: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConfFilter: t.procedure
    .input(z.object({ names: z.string().exactOptional() }))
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
          desc: z
            .string()
            .meta({ description: 'Description of the configuration' })
            .exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConfName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClusterConfName: t.procedure
    .input(z.object({ name: z.string(), section: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrushRule: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCrushRule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrushRuleName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCrushRuleName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDaemon: t.procedure
    .input(z.object({ daemon_types: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDaemonDaemonName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiErasureCodeProfile: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiErasureCodeProfile: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiErasureCodeProfileName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiErasureCodeProfileName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatureToggles: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeedback: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFeedback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeedbackApiKey: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFeedbackApiKey: t.procedure
    .input(z.object({ api_key: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFeedbackApiKey: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGrafanaDashboards: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGrafanaUrl: t.procedure
    .output(z.object({ instance: z.string().meta({ description: 'grafana instance' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrafanaValidationParams: t.procedure
    .input(z.object({ params: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareCompression: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHardwareHosts: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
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
                        health: z
                          .string()
                          .meta({ description: 'OK, Unknown, Warning or Critical' }),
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
                      description:
                        'Worst health of the components: OK, Unknown, Warning or Critical',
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
                        health: z
                          .string()
                          .meta({ description: 'OK, Unknown, Warning or Critical' }),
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
                      description:
                        'Worst health of the components: OK, Unknown, Warning or Critical',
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
                        health: z
                          .string()
                          .meta({ description: 'OK, Unknown, Warning or Critical' }),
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
                      description:
                        'Worst health of the components: OK, Unknown, Warning or Critical',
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
                        health: z
                          .string()
                          .meta({ description: 'OK, Unknown, Warning or Critical' }),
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
                      description:
                        'Worst health of the components: OK, Unknown, Warning or Critical',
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
                        health: z
                          .string()
                          .meta({ description: 'OK, Unknown, Warning or Critical' }),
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
                      description:
                        'Worst health of the components: OK, Unknown, Warning or Critical',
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
                        health: z
                          .string()
                          .meta({ description: 'OK, Unknown, Warning or Critical' }),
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
                      description:
                        'Worst health of the components: OK, Unknown, Warning or Critical',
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
                        health: z
                          .string()
                          .meta({ description: 'OK, Unknown, Warning or Critical' }),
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
                      description:
                        'Worst health of the components: OK, Unknown, Warning or Critical',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareHostsHostname: t.procedure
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
        firmware: z
          .array(z.object({}))
          .meta({ description: 'Installed firmware: name -> version' }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareSummary: t.procedure
    .input(
      z.object({ categories: z.string().exactOptional(), hostname: z.string().exactOptional() }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthFull: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetClusterCapacity: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetClusterFsid: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetTelemetryStatus: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthMinimal: t.procedure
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
          .object({
            down: z.int().meta({ description: '' }),
            up: z.int().meta({ description: '' }),
          })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthSnapshot: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHost: t.procedure
    .input(
      z.object({
        sources: z.string().exactOptional(),
        facts: z.boolean().exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_service_instances: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHost: t.procedure
    .input(
      z.object({
        addr: z.string().meta({ description: 'Network Address' }).exactOptional(),
        hostname: z.string().meta({ description: 'Hostname' }),
        labels: z.array(z.string()).meta({ description: 'Host Labels' }).exactOptional(),
        status: z.string().meta({ description: 'Host Status' }).exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostname: t.procedure
    .input(z.object({ hostname: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiHostHostname: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiHostHostname: t.procedure
    .input(z.object({ hostname: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameDaemons: t.procedure
    .input(z.object({ hostname: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameDevices: t.procedure
    .input(z.object({ hostname: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHostHostnameIdentifyDevice: t.procedure
    .input(z.object({ hostname: z.string(), device: z.string(), duration: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameInventory: t.procedure
    .input(z.object({ hostname: z.string(), refresh: z.string().exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameSmart: t.procedure
    .input(z.object({ hostname: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiDiscoveryauth: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIscsiDiscoveryauth: t.procedure
    .input(
      z.object({
        user: z.string(),
        password: z.string(),
        mutual_user: z.string(),
        mutual_password: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiTarget: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIscsiTarget: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiTargetTargetIqn: t.procedure
    .input(z.object({ target_iqn: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIscsiTargetTargetIqn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIscsiTargetTargetIqn: t.procedure
    .input(z.object({ target_iqn: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsAll: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLokiLabelNameValues: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLokiLabels: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLokiQuery: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLokiQueryRange: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMgrModule: t.procedure
    .output(
      z.array(
        z.object({
          always_on: z
            .boolean()
            .meta({ description: 'Is it an always on module?' })
            .exactOptional(),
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
                  tags: z
                    .array(z.string())
                    .meta({ description: 'Tags associated with the option' }),
                  type: z.string().meta({ description: 'Type of the option' }),
                })
                .meta({ description: 'Options' }),
            })
            .meta({ description: 'Module Options' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModuleModuleName: t.procedure
    .input(z.object({ module_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMgrModuleModuleName: t.procedure
    .input(z.object({ module_name: z.string(), config: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMgrModuleModuleNameDisable: t.procedure
    .input(z.object({ module_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMgrModuleModuleNameEnable: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModuleModuleNameOptions: t.procedure
    .input(z.object({ module_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitor: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMotd: t.procedure
    .input(z.object({ expires: z.string(), message: z.string(), severity: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMotdClear: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMultiClusterAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterCheckTokenStatus: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiMultiClusterDeleteClusterClusterNameClusterUser: t.procedure
    .input(z.object({ cluster_name: z.string(), cluster_user: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMultiClusterEditCluster: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterGetConfig: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMultiClusterGetPrometheusApiUrl: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiMultiClusterReconnectCluster: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterSecurityConfig: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiMultiClusterSetConfig: t.procedure
    .input(z.object({ config: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaCluster: t.procedure
    .input(z.object({ info: z.boolean().exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNfsGaneshaCluster: t.procedure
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
            description:
              'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
          })
          .exactOptional(),
        ingress_placement: z
          .string()
          .meta({ description: 'Ingress placement spec' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaClusterClusterId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNfsGaneshaClusterClusterId: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaExport: t.procedure
    .input(z.object({ cluster_id: z.string().exactOptional() }))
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
          protocols: z
            .array(z.int())
            .meta({ description: 'List of protocol types' })
            .exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNfsGaneshaExport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaExportClusterIdExportId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        export_id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(z.object({ cluster_id: z.string(), export_id: z.int() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGateway: t.procedure
    .input(
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayGroup: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiNvmeofGatewayIoStats: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayListenerInfoNqn: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayLogLevel: t.procedure
    .input(
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayLogLevel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayRefreshNetwork: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayStats: t.procedure
    .input(
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayThreadStats: t.procedure
    .input(
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayVersion: t.procedure
    .input(
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSpdkLogLevel: t.procedure
    .input(
      z.object({
        all_log_flags: z.boolean().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSpdkLogLevel: t.procedure
    .input(
      z.object({
        extra_log_flags: z
          .array(z.string())
          .meta({ description: 'Extra log flags' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSpdkLogLevelDisable: t.procedure
    .input(
      z.object({
        extra_log_flags: z
          .array(z.string())
          .meta({ description: 'Extra log flags' })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystem: t.procedure
    .input(
      z.object({
        nqn: z.string().exactOptional(),
        serial_number: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystem: t.procedure
    .input(
      z.object({
        dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }).exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        max_namespaces: z
          .int()
          .meta({ description: 'Maximum number of namespaces' })
          .exactOptional(),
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
        port: z
          .int()
          .meta({ description: 'Port to use for the created listeners' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqn: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqn: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        force: z.boolean().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnChangeKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnConnection: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnHost: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnHost: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnHostHostNqn: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        host_nqn: z.string(),
        force: z.boolean().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
        keep_connections: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnChangeKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnDelControllerKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnDelKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnListener: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnListener: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        host_name: z.string(),
        traddr: z.string(),
        trsvcid: z.int(),
        adrfam: z.int().exactOptional(),
        force: z.boolean().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespace: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnNamespace: t.procedure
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
          .meta({
            description: 'Key ID(s) to use for encryption pass phrases, separated by commas',
          })
          .exactOptional(),
        load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
        location: z
          .string()
          .meta({ description: 'Gateway location for namespace' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceListHosts: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceListLocations: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        nsid: z.string(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        nsid: z.string(),
        force: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidAddHost: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLocation: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidDelHost: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceNsidIoStats: t.procedure
    .input(
      z.object({
        nqn: z.string(),
        nsid: z.string(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidRefreshSize: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidResize: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetQos: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidUnpin: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsd: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsd: t.procedure
    .input(z.object({ data: z.string(), method: z.string(), tracking_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdFlags: t.procedure
    .output(z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdFlags: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdFlagsIndividual: t.procedure
    .output(
      z.object({
        flags: z.array(z.string()).meta({ description: 'List of active flags' }),
        osd: z.int().meta({ description: 'OSD ID' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdFlagsIndividual: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSafeToDelete: t.procedure
    .input(z.object({ svc_ids: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSafeToDestroy: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSettings: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOsdSvcId: t.procedure
    .input(z.object({ svc_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdSvcId: t.procedure
    .input(z.object({ svc_id: z.string(), device_class: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOsdSvcId: t.procedure
    .input(
      z.object({
        svc_id: z.string(),
        preserve_id: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdDestroy: t.procedure
    .input(z.object({ svc_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdDevices: t.procedure
    .input(z.object({ svc_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdHistogram: t.procedure
    .input(z.object({ svc_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdSvcIdMark: t.procedure
    .input(z.object({ svc_id: z.string(), action: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdPurge: t.procedure
    .input(z.object({ svc_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdReweight: t.procedure
    .input(z.object({ svc_id: z.string(), weight: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdScrub: t.procedure
    .input(z.object({ svc_id: z.string(), deep: z.boolean().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdSmart: t.procedure
    .input(z.object({ svc_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCounters: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMdsServiceId: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMgrServiceId: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMonServiceId: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersOsdServiceId: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersRbdMirrorServiceId: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersRgwServiceId: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersTcmuRunnerServiceId: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPool: t.procedure
    .input(z.object({ attrs: z.string().exactOptional(), stats: z.boolean().exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPool: t.procedure
    .input(z.object({ pool: z.string().default('rbd-mirror').exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPoolPoolName: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        attrs: z.string().exactOptional(),
        stats: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPoolPoolName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPoolPoolName: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPoolPoolNameConfiguration: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPoolPoolNameMigrate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheus: t.procedure
    .input(z.object({ cluster_filter: z.boolean().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusAlertgroup: t.procedure
    .input(z.object({ cluster_filter: z.boolean().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusData: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPrometheusNotifications: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPrometheusPrometheusQueryData: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPrometheusRemoveRemoteWrite: t.procedure
    .input(z.object({ url: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusRules: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPrometheusSetRemoteWrite: t.procedure
    .input(z.object({ remote_write_allowed_metrics: z.string(), remote_write_url: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPrometheusSilence: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiPrometheusSilenceSId: t.procedure
    .input(z.object({ s_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusSilences: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwAccounts: t.procedure
    .input(
      z.object({ daemon_name: z.string().exactOptional(), detailed: z.boolean().exactOptional() }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccounts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsExists: t.procedure
    .input(z.object({ account_name: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountId: t.procedure
    .input(z.object({ account_id: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountId: t.procedure
    .input(z.object({ account_id: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdQuota: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdQuotaStatus: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        quota_status: z.string().meta({ description: 'Quota status' }),
        quota_type: z.string().meta({ description: 'Quota type' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRoles: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      z.object({ account_id: z.int(), max_session_duration: z.string(), role_name: z.string() }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        role_assume_policy_doc: z.string().default('').exactOptional(),
        role_name: z.string().default('').exactOptional(),
        role_path: z.string().default('').exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleName: t.procedure
    .input(z.object({ role_name: z.string(), account_id: z.int() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountIdRolesRoleName: t.procedure
    .input(z.object({ role_name: z.string(), account_id: z.int() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleNamePolicy: t.procedure
    .input(z.object({ role_name: z.string(), account_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccountsAccountIdRolesRoleNamePolicy: t.procedure
    .input(
      z.object({
        role_name: z.string(),
        account_id: z.string(),
        policy_doc: z.string().meta({ description: 'Policy document JSON' }),
        policy_name: z.string().meta({ description: 'Policy name' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName: t.procedure
    .input(z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName: t.procedure
    .input(z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucket: t.procedure
    .input(
      z.object({
        stats: z.boolean().exactOptional(),
        daemon_name: z.string().exactOptional(),
        uid: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwBucket: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketDeleteEncryption: t.procedure
    .input(
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketGetEncryption: t.procedure
    .input(
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketGetEncryptionConfig: t.procedure
    .input(z.object({ daemon_name: z.string().exactOptional(), owner: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketLifecycle: t.procedure
    .input(
      z.object({
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketLifecycle: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketNotification: t.procedure
    .input(
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketNotification: t.procedure
    .input(
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        notification: z.string().default('').exactOptional(),
        owner: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketNotification: t.procedure
    .input(
      z.object({
        bucket_name: z.string(),
        notification_id: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketRatelimit: t.procedure
    .input(z.object({ daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketSetEncryptionConfig: t.procedure
    .input(
      z.object({
        config: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        encryption_type: z.string().exactOptional(),
        kms_provider: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketBucket: t.procedure
    .input(z.object({ bucket: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketBucket: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketBucket: t.procedure
    .input(z.object({ bucket: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketUidRatelimit: t.procedure
    .input(z.object({ uid: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketUidRatelimit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwDaemon: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwDaemonSetMultisiteConfig: t.procedure
    .input(
      z.object({
        daemon_name: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
        zone_name: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwDaemonSvcId: t.procedure
    .input(z.object({ svc_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncFlow: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId: t.procedure
    .input(
      z.object({
        flow_id: z.string(),
        flow_type: z.string(),
        group_id: z.string(),
        source_zone: z.string().exactOptional(),
        destination_zone: z.string().exactOptional(),
        zones: z.string().exactOptional(),
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncPipe: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncPipeGroupIdPipeId: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        pipe_id: z.string(),
        source_zones: z.string().exactOptional(),
        destination_zones: z.string().exactOptional(),
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncPolicy: t.procedure
    .input(
      z.object({
        bucket_name: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
        all_policy: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncPolicyGroup: t.procedure
    .input(
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        group_id: z.string(),
        status: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwMultisiteSyncPolicyGroup: t.procedure
    .input(
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        group_id: z.string(),
        status: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncPolicyGroupGroupId: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncPolicyGroupGroupId: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncStatus: t.procedure
    .input(z.object({ daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealm: t.procedure
    .input(z.object({ replicable: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwRealm: t.procedure
    .input(z.object({ default: z.string(), realm_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmGetAllRealmsInfo: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwRealmGetRealmTokens: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwRealmImportRealmToken: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmRealmName: t.procedure
    .input(z.object({ realm_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwRealmRealmName: t.procedure
    .input(
      z.object({
        realm_name: z.string(),
        default: z.string().default('').exactOptional(),
        new_realm_name: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwRealmRealmName: t.procedure
    .input(z.object({ realm_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwSite: t.procedure
    .input(z.object({ query: z.string().exactOptional(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwTopic: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwTopic: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwTopicKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwTopicKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUser: t.procedure
    .input(
      z.object({ daemon_name: z.string().exactOptional(), detailed: z.boolean().exactOptional() }),
    )
    .output(
      z.object({ list_of_users: z.array(z.string()).meta({ description: 'list of rgw users' }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserGetEmails: t.procedure
    .input(z.object({ daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserRatelimit: t.procedure
    .input(z.object({ daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUid: t.procedure
    .input(
      z.object({
        uid: z.string(),
        daemon_name: z.string().exactOptional(),
        stats: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUid: t.procedure
    .input(z.object({ uid: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidCapability: t.procedure
    .input(
      z.object({
        uid: z.string(),
        daemon_name: z.string().exactOptional(),
        perm: z.string(),
        type: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidCapability: t.procedure
    .input(
      z.object({
        uid: z.string(),
        type: z.string(),
        perm: z.string(),
        daemon_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidKey: t.procedure
    .input(
      z.object({
        uid: z.string(),
        key_type: z.string().exactOptional(),
        subuser: z.string().exactOptional(),
        access_key: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUidQuota: t.procedure
    .input(z.object({ uid: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUidQuota: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUidRatelimit: t.procedure
    .input(z.object({ uid: z.string(), daemon_name: z.string().exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUidRatelimit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidSubuser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidSubuserSubuser: t.procedure
    .input(
      z.object({
        uid: z.string(),
        subuser: z.string(),
        purge_keys: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZone: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwZone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneCreateSystemUser: t.procedure
    .input(z.object({ userName: z.string(), zoneName: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneGetAllZonesInfo: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZoneGetPoolNames: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZoneGetUserList: t.procedure
    .input(
      z.object({ zoneName: z.string().exactOptional(), realmName: z.string().exactOptional() }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneStorageClass: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwZoneStorageClass: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneZoneName: t.procedure
    .input(z.object({ zone_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneZoneName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZoneZoneName: t.procedure
    .input(
      z.object({
        zone_name: z.string(),
        delete_pools: z.string(),
        pools: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroup: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwZonegroup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupGetAllZonegroupsInfo: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId: t.procedure
    .input(z.object({ placement_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZonegroupStorageClass: t.procedure
    .input(z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwZonegroupStorageClass: t.procedure
    .input(z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZonegroupStorageClassPlacementIdStorageClass: t.procedure
    .input(
      z.object({
        placement_id: z.string(),
        storage_class: z.string(),
        zone_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupZonegroupName: t.procedure
    .input(z.object({ zonegroup_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZonegroupZonegroupName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZonegroupZonegroupName: t.procedure
    .input(
      z.object({
        zonegroup_name: z.string(),
        delete_pools: z.string(),
        pools: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRole: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRole: t.procedure
    .input(
      z.object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        scopes_permissions: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRoleName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRoleName: t.procedure
    .input(
      z.object({
        name: z.string(),
        description: z.string().exactOptional(),
        scopes_permissions: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRoleName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRoleNameClone: t.procedure
    .input(z.object({ name: z.string(), new_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiService: t.procedure
    .input(
      z.object({
        service_name: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiService: t.procedure
    .input(z.object({ service_name: z.string(), service_spec: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificate: t.procedure
    .input(
      z.object({
        status: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
        include_cephadm_signed: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificateRootCa: t.procedure
    .output(
      z.object({
        certificate: z.string().meta({ description: 'Root CA certificate in PEM format' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificateServiceName: t.procedure
    .input(z.object({ service_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceKnownTypes: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServiceServiceName: t.procedure
    .input(z.object({ service_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServiceServiceName: t.procedure
    .input(z.object({ service_name: z.string(), service_spec: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServiceServiceName: t.procedure
    .input(z.object({ service_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceServiceNameDaemons: t.procedure
    .input(z.object({ service_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettings: t.procedure
    .input(z.object({ names: z.string().exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSettings: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSettingsName: t.procedure
    .input(z.object({ name: z.string(), value: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSettingsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbCluster: t.procedure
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
                    description:
                      "This address will be assigned to one of the host's network devices",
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbCluster: t.procedure
    .input(z.object({ cluster_resource: z.string().meta({ description: 'cluster_resource' }) }))
    .output(
      z.object({
        results: z
          .array(
            z.object({
              resource: z
                .object({
                  auth_mode: z
                    .string()
                    .meta({ description: "Either 'active-directory' or 'user'" }),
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
                    .meta({
                      description: 'Domain-specific settings for active-directory auth mode',
                    }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  placement: z
                    .object({
                      count: z.int().meta({ description: 'Number of instances to place' }),
                    })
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
                          .meta({
                            description: 'Reference identifier for the user group resource',
                          }),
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
              success: z
                .boolean()
                .meta({ description: 'Indicates if the operation was successful' }),
            }),
          )
          .meta({ description: 'List of operation results' }),
        success: z
          .boolean()
          .meta({ description: 'Indicates if the overall operation was successful' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbClusterClusterId: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(
      z.object({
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbClusterClusterId: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbJoinauth: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbJoinauth: t.procedure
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
              success: z
                .boolean()
                .meta({ description: 'Indicates if the operation was successful' }),
            }),
          )
          .meta({ description: 'List of operation results' }),
        success: z
          .boolean()
          .meta({ description: 'Indicates if the overall operation was successful' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbJoinauthAuthId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbJoinauthAuthId: t.procedure
    .input(z.object({ auth_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbShare: t.procedure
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
            subvolumegroup: z
              .string()
              .meta({ description: 'Subvolume Group in CephFS file system' }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbShare: t.procedure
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
                  readonly: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is read-only' }),
                  resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                  share_id: z.string().meta({ description: 'Unique identifier for the share' }),
                  write_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                  write_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                  write_iops_limit: z
                    .int()
                    .meta({ description: 'QoS: max write IOPS (0=disabled)' }),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSmbShareQos: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbShareClusterIdShareId: t.procedure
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
            subvolumegroup: z
              .string()
              .meta({ description: 'Subvolume Group in CephFS file system' }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbShareClusterIdShareId: t.procedure
    .input(z.object({ cluster_id: z.string(), share_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbUsersgroups: t.procedure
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
                .array(
                  z.object({ name: z.string().meta({ description: 'The name of the group' }) }),
                )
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbUsersgroups: t.procedure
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
                              .meta({
                                description: 'Unique identifier for the join auth resource',
                              }),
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
              success: z
                .boolean()
                .meta({ description: 'Indicates if the operation was successful' }),
            }),
          )
          .meta({ description: 'List of operation results' }),
        success: z
          .boolean()
          .meta({ description: 'Indicates if the overall operation was successful' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbUsersgroupsUsersGroupsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbUsersgroupsUsersGroupsId: t.procedure
    .input(z.object({ users_groups_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSummary: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTask: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTelemetry: t.procedure
    .input(
      z.object({
        enable: z.boolean().default(true).exactOptional(),
        license_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTelemetryReport: t.procedure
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
                        'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z
                          .int()
                          .meta({ description: '' }),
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
                        'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z
                          .int()
                          .meta({ description: '' }),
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
            services: z
              .object({ rgw: z.int().meta({ description: '' }) })
              .meta({ description: '' }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserValidatePassword: t.procedure
    .input(
      z.object({
        old_password: z.string().exactOptional(),
        password: z.string(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUsername: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUsernameChangePassword: t.procedure
    .input(z.object({ username: z.string(), new_password: z.string(), old_password: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
