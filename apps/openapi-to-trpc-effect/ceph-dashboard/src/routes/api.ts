import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({ description: 'Password' }),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Token Time to Live (in hours)',
            }),
          ),
          username: Schema.String.annotate({ description: 'Username' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.Struct({
            cephfs: Schema.Array(Schema.String).annotate({ description: '' }),
          }).annotate({ description: 'List of permissions acquired' }),
          pwdExpirationDate: Schema.String.annotate({ description: 'Password expiration date' }),
          pwdUpdateRequired: Schema.Boolean.annotate({
            description: 'Is password update required?',
          }),
          sso: Schema.Boolean.annotate({ description: 'Uses single sign on?' }),
          token: Schema.String.annotate({ description: 'Authentication Token' }),
          username: Schema.String.annotate({ description: 'Username' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthCheck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.Struct({
            cephfs: Schema.Array(Schema.String).annotate({ description: '' }),
          }).annotate({ description: 'List of permissions acquired' }),
          pwdUpdateRequired: Schema.Boolean.annotate({
            description: 'Is password update required?',
          }),
          sso: Schema.Boolean.annotate({ description: 'Uses single sign on?' }),
          username: Schema.String.annotate({ description: 'Username' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogout: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            pool_name: Schema.optionalKey(Schema.String.annotate({ description: 'pool name' })),
            value: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration: Schema.optionalKey(Schema.String),
          data_pool: Schema.optionalKey(Schema.String),
          features: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.String),
          mirror_mode: Schema.optionalKey(Schema.String),
          name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
          obj_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pool_name: Schema.String,
          schedule_interval: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          size: Schema.Number.check(Schema.isInt()),
          stripe_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stripe_unit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageCloneFormatVersion: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageDefaultFeatures: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageTrash: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            pool_name: Schema.optionalKey(Schema.String.annotate({ description: 'pool name' })),
            status: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            value: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageTrashPurge: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageTrashImageIdSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_id_spec: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageTrashImageIdSpecRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_id_spec: Schema.String, new_image_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageImageSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_spec: Schema.String,
          omit_usage: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            pool_name: Schema.optionalKey(Schema.String.annotate({ description: 'pool name' })),
            value: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockImageImageSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_spec: Schema.String,
          configuration: Schema.optionalKey(Schema.String),
          enable_mirror: Schema.optionalKey(Schema.String),
          features: Schema.optionalKey(Schema.String),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          image_mirror_mode: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.String),
          mirror_mode: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          primary: Schema.optionalKey(Schema.String),
          remove_scheduling: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          resync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          schedule_interval: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          schedule_level: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageImageSpec: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_spec: Schema.String,
          configuration: Schema.optionalKey(Schema.String),
          data_pool: Schema.optionalKey(Schema.String),
          dest_image_name: Schema.String,
          dest_namespace: Schema.String,
          dest_pool_name: Schema.String,
          features: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.String),
          obj_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          snapshot_name: Schema.optionalKey(Schema.String),
          stripe_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stripe_unit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecFlatten: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecMoveTrash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_spec: Schema.String,
          delay: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_spec: Schema.String,
          mirrorImageSnapshot: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockImageImageSpecSnapSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_spec: Schema.String,
          snapshot_name: Schema.String,
          is_protected: Schema.optionalKey(Schema.Boolean),
          new_snap_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageImageSpecSnapSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_spec: Schema.String, snapshot_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnapSnapshotNameClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_spec: Schema.String,
          snapshot_name: Schema.String,
          child_image_name: Schema.String,
          child_namespace: Schema.optionalKey(Schema.String),
          child_pool_name: Schema.String,
          clone_by_snap_id: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          configuration: Schema.optionalKey(Schema.String),
          data_pool: Schema.optionalKey(Schema.String),
          features: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.String),
          obj_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stripe_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stripe_unit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnapSnapshotNameRollback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_spec: Schema.String, snapshot_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mirror_mode: Schema.String.annotate({ description: 'Mirror Mode' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, mirror_mode: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNameBootstrapPeer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, direction: Schema.String, token: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNameBootstrapToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolNamePeer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNamePeer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          client_id: Schema.String,
          cluster_name: Schema.String,
          key: Schema.optionalKey(Schema.String),
          mon_host: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, peer_uuid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          peer_uuid: Schema.String,
          client_id: Schema.optionalKey(Schema.String),
          cluster_name: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          mon_host: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, peer_uuid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringSiteName: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_name: Schema.String.annotate({ description: 'Site Name' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringSiteName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringSummary: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_data: Schema.Struct({
            daemons: Schema.Array(Schema.String).annotate({ description: '' }),
            image_error: Schema.Array(Schema.String).annotate({ description: '' }),
            image_ready: Schema.Array(Schema.String).annotate({ description: '' }),
            image_syncing: Schema.Array(Schema.String).annotate({ description: '' }),
            pools: Schema.Array(
              Schema.Struct({
                health: Schema.String.annotate({ description: 'pool health' }),
                health_color: Schema.String.annotate({ description: '' }),
                mirror_mode: Schema.String.annotate({ description: 'status' }),
                name: Schema.String.annotate({ description: 'Pool name' }),
                peer_uuids: Schema.Array(Schema.String).annotate({ description: '' }),
              }),
            ).annotate({ description: 'Pools' }),
          }).annotate({ description: '' }),
          site_name: Schema.String.annotate({ description: 'site name' }),
          status: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolNameImageNameSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, image_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, namespace: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            group: Schema.optionalKey(Schema.String.annotate({ description: 'group name' })),
            num_images: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          name: Schema.String.annotate({ description: 'Name for the new group' }),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          images: Schema.Array(Schema.Struct({})).annotate({
            description: 'List of images in the group with their pool, namespace, and name',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
          new_name: Schema.String.annotate({ description: 'New name for the group' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          image_name: Schema.String.annotate({
            description: 'Name of the image to add to the group',
          }),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupNameImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          image_name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupNameSnap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'snapshot id' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'snapshot name' })),
            namespace_type: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'namespace type' }),
            ),
            state: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'snapshot state' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameSnap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          flags: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Snapshot creation flags (optional)' }),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
          snapshot_name: Schema.String.annotate({ description: 'Name for the new snapshot' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          snapshot_name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'snapshot id' }),
          image_snap_name: Schema.String.annotate({ description: 'image snapshot name' }),
          image_snaps: Schema.Array(Schema.Struct({})).annotate({ description: 'image snapshots' }),
          name: Schema.String.annotate({ description: 'snapshot name' }),
          namespace_type: Schema.Number.check(Schema.isInt()).annotate({
            description: 'namespace type',
          }),
          state: Schema.Number.check(Schema.isInt()).annotate({ description: 'snapshot state' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          snapshot_name: Schema.String,
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
          new_snap_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the snapshot' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          snapshot_name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          snapshot_name: Schema.String,
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, namespace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameNamespaceNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, namespace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfs: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCephfs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_pool: Schema.optionalKey(Schema.String),
          metadata_pool: Schema.optionalKey(Schema.String),
          name: Schema.String,
          service_spec: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caps: Schema.String.annotate({ description: 'Path and given capabilities' }),
          client_id: Schema.String.annotate({ description: 'Cephx user ID' }),
          fs_name: Schema.String.annotate({ description: 'File system name' }),
          root_squash: Schema.String.annotate({ description: 'File System Identifier' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirror: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_name: Schema.String.annotate({ description: 'File system name' }),
          token: Schema.String.annotate({ description: 'Bootstrap token' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorDaemonStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            daemon_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Daemon ID' }),
            ),
            filesystems: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  directory_count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Directory count',
                  }),
                  filesystem_id: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Filesystem ID',
                  }),
                  name: Schema.String.annotate({ description: 'Filesystem name' }),
                  peers: Schema.Array(
                    Schema.Struct({
                      remote: Schema.Struct({
                        client_name: Schema.String.annotate({ description: 'Ceph client name' }),
                        cluster_name: Schema.String.annotate({ description: 'Remote site name' }),
                        fs_name: Schema.String.annotate({ description: 'Remote filesystem name' }),
                      }).annotate({ description: 'Remote peer information' }),
                      stats: Schema.Struct({
                        failure_count: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of sync failures',
                        }),
                        recovery_count: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of peer recoveries',
                        }),
                      }).annotate({ description: 'Peer statistics' }),
                      uuid: Schema.String.annotate({ description: 'Peer UUID' }),
                    }),
                  ).annotate({ description: 'List of peer objects' }),
                }),
              ).annotate({ description: 'List of filesystems on daemon' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_name: Schema.String.annotate({ description: 'File system name' }),
          path: Schema.String.annotate({ description: 'Directory path to mirror' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorDirectory: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorDirectoryFsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_name: Schema.String.annotate({ description: 'File system name' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_name: Schema.String.annotate({ description: 'File system name' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.String.annotate({ description: "Client entity's name" }),
          fs_name: Schema.String.annotate({ description: 'File system name' }),
          site_name: Schema.String.annotate({ description: 'Site name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            uuid: Schema.optionalKey(
              Schema.Struct({
                client_name: Schema.String.annotate({ description: 'Ceph client name' }),
                fs_name: Schema.String.annotate({ description: 'File system name' }),
                site_name: Schema.String.annotate({ description: 'Remote site name' }),
              }).annotate({ description: 'Peer ID' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String, path: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          checkpoints: Schema.Array(
            Schema.Struct({
              created_at: Schema.String.annotate({ description: 'Checkpoint creation time' }),
              error_msg: Schema.String.annotate({ description: 'Checkpoint error message' }),
              snap_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Snapshot ID' }),
              snap_name: Schema.String.annotate({ description: 'Snapshot name' }),
              status: Schema.String.annotate({ description: 'Checkpoint status' }),
              updated_at: Schema.String.annotate({ description: 'Checkpoint last update time' }),
            }),
          ).annotate({ description: 'Checkpoints for the directory' }),
          dir_root: Schema.String.annotate({ description: 'Mirrored directory path' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_name: Schema.String,
          path: Schema.String.annotate({ description: 'Mirrored directory path' }),
          snap_name: Schema.String.annotate({ description: 'Snapshot name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_name: Schema.String, path: Schema.String, snap_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorFsNameCheckpointNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_name: Schema.String,
          path: Schema.String.annotate({ description: 'Mirrored directory path' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsNameStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_name: Schema.String,
          path: Schema.optionalKey(Schema.String),
          peer_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metrics: Schema.Struct({
            '/dir_path': Schema.Struct({
              peer: Schema.Struct({
                peer_uuid: Schema.Struct({
                  current_syncing_snap: Schema.Struct({
                    avg_read_throughput_bytes: Schema.String.annotate({
                      description: 'Average read throughput',
                    }),
                    avg_write_throughput_bytes: Schema.String.annotate({
                      description: 'Average write throughput',
                    }),
                    bytes: Schema.Struct({
                      sync_bytes: Schema.String.annotate({ description: 'Bytes synced so far' }),
                      sync_percent: Schema.String.annotate({
                        description: 'Sync completion percentage',
                      }),
                      total_bytes: Schema.String.annotate({ description: 'Total bytes to sync' }),
                    }).annotate({ description: 'Byte sync progress' }),
                    crawl: Schema.Struct({
                      duration: Schema.String.annotate({ description: 'Phase duration' }),
                      state: Schema.String.annotate({
                        description: 'Phase state, e.g. completed, in-progress, or waiting',
                      }),
                    }).annotate({ description: 'Directory crawl progress' }),
                    datasync_queue_wait: Schema.Struct({
                      duration: Schema.String.annotate({ description: 'Phase duration' }),
                      state: Schema.String.annotate({
                        description: 'Phase state, e.g. completed, in-progress, or waiting',
                      }),
                    }).annotate({ description: 'Data sync queue wait progress' }),
                    eta: Schema.String.annotate({
                      description: 'Estimated time remaining for the current sync',
                    }),
                    files: Schema.Struct({
                      sync_files: Schema.String.annotate({ description: 'Files synced so far' }),
                      sync_percent: Schema.String.annotate({
                        description: 'Sync completion percentage',
                      }),
                      total_files: Schema.String.annotate({ description: 'Total files to sync' }),
                    }).annotate({ description: 'File sync progress' }),
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Snapshot ID',
                    }),
                    name: Schema.String.annotate({ description: 'Snapshot name' }),
                    'sync-mode': Schema.String.annotate({
                      description: 'Snapshot sync mode: full or delta',
                    }),
                  }).annotate({ description: 'Snapshot currently being synchronized' }),
                  failure_reason: Schema.String.annotate({
                    description: 'Last sync failure reason when state is failed',
                  }),
                  last_synced_snap: Schema.Struct({
                    crawl_duration: Schema.String.annotate({
                      description: 'Time taken to scan directory',
                    }),
                    datasync_queue_wait_duration: Schema.String.annotate({
                      description: 'Time in data sync queue',
                    }),
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Snapshot ID',
                    }),
                    name: Schema.String.annotate({ description: 'Snapshot name' }),
                    sync_bytes: Schema.String.annotate({
                      description: 'Bytes synced for the snapshot',
                    }),
                    sync_duration: Schema.String.annotate({
                      description: 'Snapshot sync duration',
                    }),
                    sync_files: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of files synced for the snapshot',
                    }),
                    sync_time_stamp: Schema.String.annotate({
                      description: 'Wall-clock time when the snapshot sync finished',
                    }),
                  }).annotate({ description: 'Last successfully synchronized snapshot' }),
                  metrics_updated_at: Schema.Number.annotate({
                    description: 'Wall-clock time when metrics were last updated',
                  }),
                  snaps_deleted: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of snapshots deleted on the peer',
                  }),
                  snaps_renamed: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of snapshots renamed on the peer',
                  }),
                  snaps_synced: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of snapshots synchronized',
                  }),
                  state: Schema.String.annotate({
                    description: 'Mirror sync state: idle, syncing, stale, or failed',
                  }),
                }).annotate({ description: 'Sync statistics keyed by peer UUID' }),
              }).annotate({ description: 'Peer sync statistics for the mirrored directory' }),
            }).annotate({ description: 'Mirror directory metrics keyed by absolute path' }),
          }).annotate({
            description: 'Snapshot mirror sync metrics grouped by mirrored directory path',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorFsNamePeerUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_name: Schema.String, peer_uuid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsRemoveName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Existing FS Name' }),
          new_name: Schema.String.annotate({ description: 'New FS Name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs: Schema.String,
          group: Schema.optionalKey(Schema.String),
          path: Schema.String,
          retention_policy: Schema.optionalKey(Schema.String),
          snap_schedule: Schema.String,
          start: Schema.String,
          subvol: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSnapshotScheduleFs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs: Schema.String,
          path: Schema.optionalKey(Schema.String),
          recursive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSnapshotScheduleFsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs: Schema.String,
          path: Schema.String,
          group: Schema.optionalKey(Schema.String),
          retention_to_add: Schema.optionalKey(Schema.String),
          retention_to_remove: Schema.optionalKey(Schema.String),
          subvol: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotScheduleFsPathActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs: Schema.String,
          path: Schema.String,
          group: Schema.optionalKey(Schema.String),
          schedule: Schema.String,
          start: Schema.String,
          subvol: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotScheduleFsPathDeactivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs: Schema.String,
          path: Schema.String,
          group: Schema.optionalKey(Schema.String),
          schedule: Schema.String,
          start: Schema.String,
          subvol: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs: Schema.String,
          path: Schema.String,
          schedule: Schema.String,
          start: Schema.String,
          retention_policy: Schema.optionalKey(Schema.String),
          subvol: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subvol_name: Schema.String, vol_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_name: Schema.String, vol_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeGroupVolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ vol_name: Schema.String, info: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeGroupVolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          group_name: Schema.String,
          size: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeGroupVolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ vol_name: Schema.String, group_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeGroupVolNameInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ vol_name: Schema.String, group_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          snap_name: Schema.String,
          subvol_name: Schema.String,
          vol_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeSnapshotClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clone_name: Schema.String,
          group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          snap_name: Schema.String,
          subvol_name: Schema.String,
          target_group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          vol_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeSnapshotVolNameSubvolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          subvol_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
          info: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeSnapshotVolNameSubvolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          subvol_name: Schema.String,
          snap_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          subvol_name: Schema.String,
          snap_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
          info: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeVolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          size: Schema.Number.check(Schema.isInt()),
          subvol_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeVolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          subvol_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
          retain_snapshots: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ vol_name: Schema.String, group_name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          subvol_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameSnapshotVisibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          subvol_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeVolNameSnapshotVisibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vol_name: Schema.String,
          group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          subvol_name: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdClientClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String, client_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdClients: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdGetRootDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdLsDir: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_id: Schema.String,
          path: Schema.optionalKey(Schema.String),
          depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdMdsCounters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_id: Schema.String,
          counters: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdQuota: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String, path: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_bytes: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          max_files: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsFsIdQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_id: Schema.String,
          max_bytes: Schema.optionalKey(Schema.String),
          max_files: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsFsIdRenamePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_id: Schema.String, dst_path: Schema.String, src_path: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_id: Schema.String, path: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdStatfs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String, path: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bytes: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          files: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          subdirs: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdTree: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String, path: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdTree: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String, path: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdUnlink: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String, path: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdWriteToFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_id: Schema.String, buf: Schema.String, path: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCluster: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.String.annotate({ description: 'Cluster Status' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(Schema.Boolean),
          image: Schema.optionalKey(Schema.String),
          show_all_versions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClusterUpgradePause: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClusterUpgradeResume: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUpgradeStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_types: Schema.optionalKey(Schema.String),
          host_placement: Schema.optionalKey(Schema.String),
          image: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          services: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUpgradeStatus: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClusterUpgradeStop: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUser: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capabilities: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cap: Schema.String.annotate({ description: 'Capability to edit; eg. allow *' }),
                entity: Schema.String.annotate({ description: 'Entity to edit' }),
              }),
            ).annotate({ description: 'List of updated capabilities to user_entity' }),
          ),
          user_entity: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Entity to edit',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capabilities: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cap: Schema.String.annotate({ description: 'Capability to add; eg. allow *' }),
                entity: Schema.String.annotate({ description: 'Entity to add' }),
              }),
            ).annotate({ description: 'List of capabilities to add to user_entity' }),
          ),
          import_data: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          user_entity: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Entity to add',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUserExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entities: Schema.Array(Schema.String).annotate({
            description: 'List of entities to export',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClusterUserUserEntities: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_entities: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConf: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterConf: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ options: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterConf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force_update: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Force update the config option' }),
          ),
          name: Schema.String.annotate({ description: 'Config option name' }),
          value: Schema.Array(
            Schema.Struct({
              section: Schema.String.annotate({
                description: 'Section/Client where config needs to be updated',
              }),
              value: Schema.String.annotate({ description: 'Value of the config option' }),
            }),
          ).annotate({ description: 'Section and Value of the config option' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConfFilter: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ names: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            can_update_at_runtime: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Check if can update at runtime' }),
            ),
            daemon_default: Schema.optionalKey(
              Schema.String.annotate({ description: 'Daemon specific default value' }),
            ),
            default: Schema.optionalKey(
              Schema.String.annotate({ description: 'Default value for the config option' }),
            ),
            desc: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description of the configuration' }),
            ),
            enum_values: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'List of enums allowed' }),
            ),
            flags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'List of flags associated' }),
            ),
            level: Schema.optionalKey(
              Schema.String.annotate({ description: 'Config option level' }),
            ),
            long_desc: Schema.optionalKey(
              Schema.String.annotate({ description: 'Elaborated description' }),
            ),
            max: Schema.optionalKey(Schema.String.annotate({ description: 'Maximum value' })),
            min: Schema.optionalKey(Schema.String.annotate({ description: 'Minimum value' })),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the config option' }),
            ),
            see_also: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'Related config options' }),
            ),
            services: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Services associated with the config option',
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Tags associated with the cluster',
              }),
            ),
            type: Schema.optionalKey(Schema.String.annotate({ description: 'Config option type' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConfName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClusterConfName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, section: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrushRule: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_size: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum size of Rule',
          }),
          min_size: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Minimum size of Rule',
          }),
          rule_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Rule ID' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name' }),
          ruleset: Schema.Number.check(Schema.isInt()).annotate({
            description: 'RuleSet related to the rule',
          }),
          steps: Schema.Array(Schema.Struct({})).annotate({
            description: 'Steps included in the rule',
          }),
          type: Schema.Number.check(Schema.isInt()).annotate({ description: 'Type of Rule' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCrushRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_class: Schema.optionalKey(Schema.String),
          failure_domain: Schema.String,
          name: Schema.String,
          pool_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('replication'))),
          profile: Schema.optionalKey(Schema.String),
          root: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrushRuleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCrushRuleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDaemon: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_types: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDaemonDaemonName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.String,
          action: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          container_image: Schema.optionalKey(Schema.String),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiErasureCodeProfile: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            'crush-failure-domain': Schema.optionalKey(Schema.String.annotate({ description: '' })),
            k: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of data chunks',
              }),
            ),
            m: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of coding chunks',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the profile' }),
            ),
            plugin: Schema.optionalKey(Schema.String.annotate({ description: 'Plugin Info' })),
            technique: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiErasureCodeProfile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiErasureCodeProfileName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiErasureCodeProfileName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatureToggles: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cephfs: Schema.Boolean.annotate({ description: '' }),
          iscsi: Schema.Boolean.annotate({ description: '' }),
          mirroring: Schema.Boolean.annotate({ description: '' }),
          nfs: Schema.Boolean.annotate({ description: '' }),
          rbd: Schema.Boolean.annotate({ description: '' }),
          rgw: Schema.Boolean.annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeedback: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          description: Schema.String,
          project: Schema.String,
          subject: Schema.String,
          tracker: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeedbackApiKey: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFeedbackApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFeedbackApiKey: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGrafanaDashboards: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrafanaUrl: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance: Schema.String.annotate({ description: 'grafana instance' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrafanaValidationParams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ params: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareCompression: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareHosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            compression: Schema.optionalKey(
              Schema.Struct({
                compression_ratio: Schema.Number.annotate({
                  description: 'Logical / physical bytes used',
                }),
                efficiency_percent: Schema.Number.annotate({
                  description: 'Space saved, in percent',
                }),
                fcm_drive_count: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of FCM drives',
                }),
                log_util_percent: Schema.Number.annotate({
                  description: 'Logical space used, in percent',
                }),
                phy_util_percent: Schema.Number.annotate({
                  description: 'Physical space used, in percent',
                }),
                savings_bytes: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Logical minus physical bytes used',
                }),
              }).annotate({
                description:
                  'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
              }),
            ),
            firmware: Schema.optionalKey(
              Schema.Array(Schema.Struct({})).annotate({
                description: 'Installed firmware: name -> version',
              }),
            ),
            health: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Worst health of the categories that have components',
              }),
            ),
            hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Host name' })),
            sn: Schema.optionalKey(Schema.String.annotate({ description: 'Serial number' })),
            status: Schema.optionalKey(
              Schema.Struct({
                fans: Schema.Struct({
                  components: Schema.Array(
                    Schema.Struct({
                      chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                      health: Schema.String.annotate({
                        description: 'OK, Unknown, Warning or Critical',
                      }),
                      id: Schema.String.annotate({ description: 'Component id' }),
                      state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  ).annotate({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                  critical: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Critical',
                  }),
                  health: Schema.String.annotate({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                  ok: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health OK',
                  }),
                  total: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of components',
                  }),
                  unknown: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components whose health is not reported',
                  }),
                  warning: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Warning',
                  }),
                }).annotate({ description: 'fans components' }),
                memory: Schema.Struct({
                  components: Schema.Array(
                    Schema.Struct({
                      chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                      health: Schema.String.annotate({
                        description: 'OK, Unknown, Warning or Critical',
                      }),
                      id: Schema.String.annotate({ description: 'Component id' }),
                      state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  ).annotate({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                  critical: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Critical',
                  }),
                  health: Schema.String.annotate({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                  ok: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health OK',
                  }),
                  total: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of components',
                  }),
                  unknown: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components whose health is not reported',
                  }),
                  warning: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Warning',
                  }),
                }).annotate({ description: 'memory components' }),
                network: Schema.Struct({
                  components: Schema.Array(
                    Schema.Struct({
                      chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                      health: Schema.String.annotate({
                        description: 'OK, Unknown, Warning or Critical',
                      }),
                      id: Schema.String.annotate({ description: 'Component id' }),
                      state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  ).annotate({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                  critical: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Critical',
                  }),
                  health: Schema.String.annotate({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                  ok: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health OK',
                  }),
                  total: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of components',
                  }),
                  unknown: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components whose health is not reported',
                  }),
                  warning: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Warning',
                  }),
                }).annotate({ description: 'network components' }),
                power: Schema.Struct({
                  components: Schema.Array(
                    Schema.Struct({
                      chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                      health: Schema.String.annotate({
                        description: 'OK, Unknown, Warning or Critical',
                      }),
                      id: Schema.String.annotate({ description: 'Component id' }),
                      state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  ).annotate({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                  critical: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Critical',
                  }),
                  health: Schema.String.annotate({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                  ok: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health OK',
                  }),
                  total: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of components',
                  }),
                  unknown: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components whose health is not reported',
                  }),
                  warning: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Warning',
                  }),
                }).annotate({ description: 'power components' }),
                processors: Schema.Struct({
                  components: Schema.Array(
                    Schema.Struct({
                      chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                      health: Schema.String.annotate({
                        description: 'OK, Unknown, Warning or Critical',
                      }),
                      id: Schema.String.annotate({ description: 'Component id' }),
                      state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  ).annotate({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                  critical: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Critical',
                  }),
                  health: Schema.String.annotate({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                  ok: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health OK',
                  }),
                  total: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of components',
                  }),
                  unknown: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components whose health is not reported',
                  }),
                  warning: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Warning',
                  }),
                }).annotate({ description: 'processors components' }),
                storage: Schema.Struct({
                  components: Schema.Array(
                    Schema.Struct({
                      chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                      health: Schema.String.annotate({
                        description: 'OK, Unknown, Warning or Critical',
                      }),
                      id: Schema.String.annotate({ description: 'Component id' }),
                      state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  ).annotate({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                  critical: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Critical',
                  }),
                  health: Schema.String.annotate({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                  ok: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health OK',
                  }),
                  total: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of components',
                  }),
                  unknown: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components whose health is not reported',
                  }),
                  warning: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Warning',
                  }),
                }).annotate({ description: 'storage components' }),
                temperatures: Schema.Struct({
                  components: Schema.Array(
                    Schema.Struct({
                      chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                      health: Schema.String.annotate({
                        description: 'OK, Unknown, Warning or Critical',
                      }),
                      id: Schema.String.annotate({ description: 'Component id' }),
                      state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                    }),
                  ).annotate({
                    description: 'Components; each also carries the fields its category reports',
                  }),
                  critical: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Critical',
                  }),
                  health: Schema.String.annotate({
                    description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                  }),
                  ok: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health OK',
                  }),
                  total: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of components',
                  }),
                  unknown: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components whose health is not reported',
                  }),
                  warning: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Components with health Warning',
                  }),
                }).annotate({ description: 'temperatures components' }),
              }).annotate({ description: 'Hardware per category' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareHostsHostname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          compression: Schema.Struct({
            compression_ratio: Schema.Number.annotate({
              description: 'Logical / physical bytes used',
            }),
            efficiency_percent: Schema.Number.annotate({ description: 'Space saved, in percent' }),
            fcm_drive_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of FCM drives',
            }),
            log_util_percent: Schema.Number.annotate({
              description: 'Logical space used, in percent',
            }),
            phy_util_percent: Schema.Number.annotate({
              description: 'Physical space used, in percent',
            }),
            savings_bytes: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Logical minus physical bytes used',
            }),
          }).annotate({
            description:
              'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
          }),
          firmware: Schema.Array(Schema.Struct({})).annotate({
            description: 'Installed firmware: name -> version',
          }),
          health: Schema.String.annotate({
            description: 'Worst health of the categories that have components',
          }),
          hostname: Schema.String.annotate({ description: 'Host name' }),
          sn: Schema.String.annotate({ description: 'Serial number' }),
          status: Schema.Struct({
            fans: Schema.Struct({
              components: Schema.Array(
                Schema.Struct({
                  chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                  health: Schema.String.annotate({
                    description: 'OK, Unknown, Warning or Critical',
                  }),
                  id: Schema.String.annotate({ description: 'Component id' }),
                  state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                }),
              ).annotate({
                description: 'Components; each also carries the fields its category reports',
              }),
              critical: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Critical',
              }),
              health: Schema.String.annotate({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
              ok: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health OK',
              }),
              total: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of components',
              }),
              unknown: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components whose health is not reported',
              }),
              warning: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Warning',
              }),
            }).annotate({ description: 'fans components' }),
            memory: Schema.Struct({
              components: Schema.Array(
                Schema.Struct({
                  chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                  health: Schema.String.annotate({
                    description: 'OK, Unknown, Warning or Critical',
                  }),
                  id: Schema.String.annotate({ description: 'Component id' }),
                  state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                }),
              ).annotate({
                description: 'Components; each also carries the fields its category reports',
              }),
              critical: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Critical',
              }),
              health: Schema.String.annotate({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
              ok: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health OK',
              }),
              total: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of components',
              }),
              unknown: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components whose health is not reported',
              }),
              warning: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Warning',
              }),
            }).annotate({ description: 'memory components' }),
            network: Schema.Struct({
              components: Schema.Array(
                Schema.Struct({
                  chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                  health: Schema.String.annotate({
                    description: 'OK, Unknown, Warning or Critical',
                  }),
                  id: Schema.String.annotate({ description: 'Component id' }),
                  state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                }),
              ).annotate({
                description: 'Components; each also carries the fields its category reports',
              }),
              critical: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Critical',
              }),
              health: Schema.String.annotate({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
              ok: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health OK',
              }),
              total: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of components',
              }),
              unknown: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components whose health is not reported',
              }),
              warning: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Warning',
              }),
            }).annotate({ description: 'network components' }),
            power: Schema.Struct({
              components: Schema.Array(
                Schema.Struct({
                  chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                  health: Schema.String.annotate({
                    description: 'OK, Unknown, Warning or Critical',
                  }),
                  id: Schema.String.annotate({ description: 'Component id' }),
                  state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                }),
              ).annotate({
                description: 'Components; each also carries the fields its category reports',
              }),
              critical: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Critical',
              }),
              health: Schema.String.annotate({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
              ok: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health OK',
              }),
              total: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of components',
              }),
              unknown: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components whose health is not reported',
              }),
              warning: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Warning',
              }),
            }).annotate({ description: 'power components' }),
            processors: Schema.Struct({
              components: Schema.Array(
                Schema.Struct({
                  chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                  health: Schema.String.annotate({
                    description: 'OK, Unknown, Warning or Critical',
                  }),
                  id: Schema.String.annotate({ description: 'Component id' }),
                  state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                }),
              ).annotate({
                description: 'Components; each also carries the fields its category reports',
              }),
              critical: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Critical',
              }),
              health: Schema.String.annotate({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
              ok: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health OK',
              }),
              total: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of components',
              }),
              unknown: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components whose health is not reported',
              }),
              warning: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Warning',
              }),
            }).annotate({ description: 'processors components' }),
            storage: Schema.Struct({
              components: Schema.Array(
                Schema.Struct({
                  chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                  health: Schema.String.annotate({
                    description: 'OK, Unknown, Warning or Critical',
                  }),
                  id: Schema.String.annotate({ description: 'Component id' }),
                  state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                }),
              ).annotate({
                description: 'Components; each also carries the fields its category reports',
              }),
              critical: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Critical',
              }),
              health: Schema.String.annotate({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
              ok: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health OK',
              }),
              total: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of components',
              }),
              unknown: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components whose health is not reported',
              }),
              warning: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Warning',
              }),
            }).annotate({ description: 'storage components' }),
            temperatures: Schema.Struct({
              components: Schema.Array(
                Schema.Struct({
                  chassis_id: Schema.String.annotate({ description: 'Chassis id' }),
                  health: Schema.String.annotate({
                    description: 'OK, Unknown, Warning or Critical',
                  }),
                  id: Schema.String.annotate({ description: 'Component id' }),
                  state: Schema.String.annotate({ description: 'Redfish state, e.g. Enabled' }),
                }),
              ).annotate({
                description: 'Components; each also carries the fields its category reports',
              }),
              critical: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Critical',
              }),
              health: Schema.String.annotate({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
              ok: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health OK',
              }),
              total: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of components',
              }),
              unknown: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components whose health is not reported',
              }),
              warning: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Components with health Warning',
              }),
            }).annotate({ description: 'temperatures components' }),
          }).annotate({ description: 'Hardware per category' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(Schema.String),
          hostname: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthFull: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetClusterCapacity: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthGetClusterFsid: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthGetTelemetryStatus: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthMinimal: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_perf: Schema.Struct({
            read_bytes_sec: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            read_op_per_sec: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            recovering_bytes_per_sec: Schema.Number.check(Schema.isInt()).annotate({
              description: '',
            }),
            write_bytes_sec: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            write_op_per_sec: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          }).annotate({ description: '' }),
          df: Schema.Struct({
            stats: Schema.Struct({
              total_avail_bytes: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              total_bytes: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              total_used_raw_bytes: Schema.Number.check(Schema.isInt()).annotate({
                description: '',
              }),
            }).annotate({ description: '' }),
          }).annotate({ description: '' }),
          fs_map: Schema.Struct({
            filesystems: Schema.Array(
              Schema.Struct({
                mdsmap: Schema.Struct({
                  balancer: Schema.String.annotate({ description: '' }),
                  btime: Schema.String.annotate({ description: '' }),
                  compat: Schema.Struct({
                    compat: Schema.String.annotate({ description: '' }),
                    incompat: Schema.String.annotate({ description: '' }),
                    ro_compat: Schema.String.annotate({ description: '' }),
                  }).annotate({ description: '' }),
                  created: Schema.String.annotate({ description: '' }),
                  damaged: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                    description: '',
                  }),
                  data_pools: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                    description: '',
                  }),
                  enabled: Schema.Boolean.annotate({ description: '' }),
                  epoch: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  ever_allowed_features: Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                  explicitly_allowed_features: Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                  failed: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                    description: '',
                  }),
                  flags: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  fs_name: Schema.String.annotate({ description: '' }),
                  in: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                    description: '',
                  }),
                  info: Schema.String.annotate({ description: '' }),
                  last_failure: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  last_failure_osd_epoch: Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                  max_file_size: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  max_mds: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  metadata_pool: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  modified: Schema.String.annotate({ description: '' }),
                  required_client_features: Schema.String.annotate({ description: '' }),
                  root: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  session_autoclose: Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                  session_timeout: Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                  standby_count_wanted: Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                  stopped: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                    description: '',
                  }),
                  tableserver: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  up: Schema.String.annotate({ description: '' }),
                }).annotate({ description: '' }),
                standbys: Schema.String.annotate({ description: '' }),
              }),
            ).annotate({ description: '' }),
          }).annotate({ description: '' }),
          health: Schema.Struct({
            checks: Schema.String.annotate({ description: '' }),
            mutes: Schema.String.annotate({ description: '' }),
            status: Schema.String.annotate({ description: '' }),
          }).annotate({ description: '' }),
          hosts: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          iscsi_daemons: Schema.Struct({
            down: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            up: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          }).annotate({ description: '' }),
          mgr_map: Schema.Struct({
            active_name: Schema.String.annotate({ description: '' }),
            standbys: Schema.String.annotate({ description: '' }),
          }).annotate({ description: '' }),
          mon_status: Schema.Struct({
            monmap: Schema.Struct({ mons: Schema.String.annotate({ description: '' }) }).annotate({
              description: '',
            }),
            quorum: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: '' }),
          }).annotate({ description: '' }),
          osd_map: Schema.Struct({
            osds: Schema.Array(
              Schema.Struct({
                in: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                up: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              }),
            ).annotate({ description: '' }),
          }).annotate({ description: '' }),
          pg_info: Schema.Struct({
            object_stats: Schema.Struct({
              num_object_copies: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_objects: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_objects_degraded: Schema.Number.check(Schema.isInt()).annotate({
                description: '',
              }),
              num_objects_misplaced: Schema.Number.check(Schema.isInt()).annotate({
                description: '',
              }),
              num_objects_unfound: Schema.Number.check(Schema.isInt()).annotate({
                description: '',
              }),
            }).annotate({ description: '' }),
            pgs_per_osd: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            statuses: Schema.String.annotate({ description: '' }),
          }).annotate({ description: '' }),
          pools: Schema.String.annotate({ description: '' }),
          rgw: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          scrub_status: Schema.String.annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthSnapshot: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fsid: Schema.String.annotate({ description: 'Cluster filesystem ID' }),
          fsmap: Schema.Struct({
            num_active: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of active mds',
            }),
            num_standbys: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Standby MDS count',
            }),
          }).annotate({ description: 'Filesystem map details' }),
          health: Schema.Struct({
            checks: Schema.Struct({
              '<check_name>': Schema.Struct({
                muted: Schema.Boolean.annotate({ description: 'Whether the check is muted' }),
                severity: Schema.String.annotate({ description: 'Health severity level' }),
                summary: Schema.Struct({
                  count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Occurrence count',
                  }),
                  message: Schema.String.annotate({ description: 'Human-readable summary' }),
                }).annotate({ description: 'Summary details' }),
              }).annotate({ description: 'Individual health check object' }),
            }).annotate({ description: 'Health checks keyed by name' }),
            mutes: Schema.Array(Schema.String).annotate({
              description: 'List of muted check names',
            }),
            status: Schema.String.annotate({ description: 'Overall health status' }),
          }).annotate({ description: 'Cluster health overview' }),
          mgrmap: Schema.Struct({
            num_active: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of active managers',
            }),
            num_standbys: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Standby manager count',
            }),
          }).annotate({ description: 'Manager map details' }),
          monmap: Schema.Struct({
            num_mons: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of monitors',
            }),
            quorum: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'List of monitors in quorum',
            }),
          }).annotate({ description: 'Monitor map details' }),
          num_hosts: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Count of hosts',
          }),
          num_hosts_available: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Count of available hosts',
          }),
          num_iscsi_gateways: Schema.Struct({
            down: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of iSCSI gateways not running',
            }),
            up: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of iSCSI gateways running',
            }),
          }).annotate({ description: 'Iscsi gateways status' }),
          num_rgw_gateways: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Count of RGW gateway daemons running',
          }),
          osdmap: Schema.Struct({
            in: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of OSDs in' }),
            num_osds: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total OSD count',
            }),
            up: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of OSDs up' }),
          }).annotate({ description: 'OSD map details' }),
          pgmap: Schema.Struct({
            bytes_total: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total capacity in bytes',
            }),
            bytes_used: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Used capacity in bytes',
            }),
            num_pgs: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total PG count',
            }),
            num_pools: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of pools',
            }),
            pgs_by_state: Schema.Array(
              Schema.Struct({
                count: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Count of PGs in this state',
                }),
                state_name: Schema.String.annotate({ description: 'Placement group state' }),
              }),
            ).annotate({ description: 'List of PG counts by state' }),
            recovering_bytes_per_sec: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total recovery in bytes',
            }),
          }).annotate({ description: 'Placement group map details' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sources: Schema.optionalKey(Schema.String),
          facts: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          include_service_instances: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addr: Schema.String.annotate({ description: 'Host address' }),
          ceph_version: Schema.String.annotate({ description: 'Ceph version' }),
          hostname: Schema.String.annotate({ description: 'Hostname' }),
          labels: Schema.Array(Schema.String).annotate({
            description: 'Labels related to the host',
          }),
          service_instances: Schema.Array(
            Schema.Struct({
              count: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of instances of the service',
              }),
              type: Schema.String.annotate({ description: 'type of service' }),
            }),
          ).annotate({ description: 'Service instances related to the host' }),
          service_type: Schema.String.annotate({ description: '' }),
          services: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'Service Id' }),
              type: Schema.String.annotate({ description: 'type of service' }),
            }),
          ).annotate({ description: 'Services related to the host' }),
          sources: Schema.Struct({
            ceph: Schema.Boolean.annotate({ description: '' }),
            orchestrator: Schema.Boolean.annotate({ description: '' }),
          }).annotate({ description: 'Host Sources' }),
          status: Schema.String.annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addr: Schema.optionalKey(Schema.String.annotate({ description: 'Network Address' })),
          hostname: Schema.String.annotate({ description: 'Hostname' }),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Host Labels' }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ description: 'Host Status' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiHostHostname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String,
          drain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Drain Host',
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Force Enter Maintenance',
          }),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Host Labels' }),
          ),
          maintenance: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Enter/Exit Maintenance' }),
          update_labels: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Update Labels' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiHostHostname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameDaemons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameDevices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHostHostnameIdentifyDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ hostname: Schema.String, device: Schema.String, duration: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameInventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ hostname: Schema.String, refresh: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addr: Schema.String.annotate({ description: 'Host address' }),
          devices: Schema.Array(
            Schema.Struct({
              available: Schema.Boolean.annotate({
                description: 'If the device can be provisioned to an OSD',
              }),
              device_id: Schema.String.annotate({ description: "Device's udev ID" }),
              human_readable_type: Schema.String.annotate({
                description: 'Device type. ssd or hdd',
              }),
              lsm_data: Schema.Struct({
                errors: Schema.Array(Schema.String).annotate({ description: '' }),
                health: Schema.String.annotate({ description: '' }),
                ledSupport: Schema.Struct({
                  FAILstatus: Schema.String.annotate({ description: '' }),
                  FAILsupport: Schema.String.annotate({ description: '' }),
                  IDENTstatus: Schema.String.annotate({ description: '' }),
                  IDENTsupport: Schema.String.annotate({ description: '' }),
                }).annotate({ description: '' }),
                linkSpeed: Schema.String.annotate({ description: '' }),
                mediaType: Schema.String.annotate({ description: '' }),
                rpm: Schema.String.annotate({ description: '' }),
                serialNum: Schema.String.annotate({ description: '' }),
                transport: Schema.String.annotate({ description: '' }),
              }).annotate({ description: '' }),
              lvs: Schema.Array(
                Schema.Struct({
                  block_uuid: Schema.String.annotate({ description: '' }),
                  cluster_fsid: Schema.String.annotate({ description: '' }),
                  cluster_name: Schema.String.annotate({ description: '' }),
                  name: Schema.String.annotate({ description: '' }),
                  osd_fsid: Schema.String.annotate({ description: '' }),
                  osd_id: Schema.String.annotate({ description: '' }),
                  osdspec_affinity: Schema.String.annotate({ description: '' }),
                  type: Schema.String.annotate({ description: '' }),
                }),
              ).annotate({ description: '' }),
              osd_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Device OSD IDs',
              }),
              path: Schema.String.annotate({ description: 'Device path' }),
              rejected_reasons: Schema.Array(Schema.String).annotate({ description: '' }),
              sys_api: Schema.Struct({
                human_readable_size: Schema.String.annotate({ description: '' }),
                locked: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                model: Schema.String.annotate({ description: '' }),
                nr_requests: Schema.String.annotate({ description: '' }),
                partitions: Schema.Struct({
                  partition_name: Schema.Struct({
                    holders: Schema.Array(Schema.String).annotate({ description: '' }),
                    human_readable_size: Schema.String.annotate({ description: '' }),
                    sectors: Schema.String.annotate({ description: '' }),
                    sectorsize: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                    size: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                    start: Schema.String.annotate({ description: '' }),
                  }).annotate({ description: '' }),
                }).annotate({ description: '' }),
                path: Schema.String.annotate({ description: '' }),
                removable: Schema.String.annotate({ description: '' }),
                rev: Schema.String.annotate({ description: '' }),
                ro: Schema.String.annotate({ description: '' }),
                rotational: Schema.String.annotate({ description: '' }),
                sas_address: Schema.String.annotate({ description: '' }),
                sas_device_handle: Schema.String.annotate({ description: '' }),
                scheduler_mode: Schema.String.annotate({ description: '' }),
                sectors: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                sectorsize: Schema.String.annotate({ description: '' }),
                size: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                support_discard: Schema.String.annotate({ description: '' }),
                vendor: Schema.String.annotate({ description: '' }),
              }).annotate({ description: '' }),
            }),
          ).annotate({ description: 'Host devices' }),
          labels: Schema.Array(Schema.String).annotate({ description: 'Host labels' }),
          name: Schema.String.annotate({ description: 'Hostname' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameSmart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiDiscoveryauth: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            mutual_password: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            mutual_user: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            password: Schema.optionalKey(Schema.String.annotate({ description: 'password' })),
            user: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIscsiDiscoveryauth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          password: Schema.String,
          mutual_user: Schema.String,
          mutual_password: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiTarget: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIscsiTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acl_enabled: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(Schema.String),
          clients: Schema.optionalKey(Schema.String),
          disks: Schema.optionalKey(Schema.String),
          groups: Schema.optionalKey(Schema.String),
          portals: Schema.optionalKey(Schema.String),
          target_controls: Schema.optionalKey(Schema.String),
          target_iqn: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiTargetTargetIqn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_iqn: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIscsiTargetTargetIqn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_iqn: Schema.String,
          acl_enabled: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(Schema.String),
          clients: Schema.optionalKey(Schema.String),
          disks: Schema.optionalKey(Schema.String),
          groups: Schema.optionalKey(Schema.String),
          new_target_iqn: Schema.optionalKey(Schema.String),
          portals: Schema.optionalKey(Schema.String),
          target_controls: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIscsiTargetTargetIqn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_iqn: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsAll: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audit_log: Schema.Array(
            Schema.Struct({
              addrs: Schema.Struct({
                addrvec: Schema.Array(
                  Schema.Struct({
                    addr: Schema.String.annotate({ description: 'IP Address' }),
                    nonce: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                    type: Schema.String.annotate({ description: '' }),
                  }),
                ).annotate({ description: '' }),
              }).annotate({ description: '' }),
              channel: Schema.String.annotate({ description: '' }),
              message: Schema.String.annotate({ description: '' }),
              name: Schema.String.annotate({ description: '' }),
              priority: Schema.String.annotate({ description: '' }),
              rank: Schema.String.annotate({ description: '' }),
              seq: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              stamp: Schema.String.annotate({ description: '' }),
            }),
          ).annotate({ description: 'Audit log' }),
          clog: Schema.Array(Schema.String).annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLokiLabelNameValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLokiLabels: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLokiQuery: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLokiQueryRange: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModule: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            always_on: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Is it an always on module?' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Is Module Enabled' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Module Name' })),
            options: Schema.optionalKey(
              Schema.Struct({
                Option_name: Schema.Struct({
                  default_value: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Default value for the option',
                  }),
                  desc: Schema.String.annotate({ description: 'Description of the option' }),
                  enum_allowed: Schema.Array(Schema.String).annotate({ description: '' }),
                  flags: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'List of flags associated',
                  }),
                  level: Schema.String.annotate({ description: 'Option level' }),
                  long_desc: Schema.String.annotate({ description: 'Elaborated description' }),
                  max: Schema.String.annotate({ description: 'Maximum value' }),
                  min: Schema.String.annotate({ description: 'Minimum value' }),
                  name: Schema.String.annotate({ description: 'Name of the option' }),
                  see_also: Schema.Array(Schema.String).annotate({
                    description: 'Related options',
                  }),
                  tags: Schema.Array(Schema.String).annotate({
                    description: 'Tags associated with the option',
                  }),
                  type: Schema.String.annotate({ description: 'Type of the option' }),
                }).annotate({ description: 'Options' }),
              }).annotate({ description: 'Module Options' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModuleModuleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ module_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMgrModuleModuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ module_name: Schema.String, config: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMgrModuleModuleNameDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ module_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMgrModuleModuleNameEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          module_name: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Force enablement when not all mgr daemons support the module',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModuleModuleNameOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ module_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitor: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          in_quorum: Schema.Array(
            Schema.Struct({
              addr: Schema.String.annotate({ description: '' }),
              name: Schema.String.annotate({ description: '' }),
              priority: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              public_addr: Schema.String.annotate({ description: '' }),
              public_addrs: Schema.Struct({
                addrvec: Schema.Array(
                  Schema.Struct({
                    addr: Schema.String.annotate({ description: '' }),
                    nonce: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                    type: Schema.String.annotate({ description: '' }),
                  }),
                ).annotate({ description: '' }),
              }).annotate({ description: '' }),
              rank: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              stats: Schema.Struct({
                num_sessions: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description: '',
                }),
              }).annotate({ description: '' }),
              weight: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }),
          ).annotate({ description: '' }),
          mon_status: Schema.Struct({
            election_epoch: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            extra_probe_peers: Schema.Array(Schema.String).annotate({ description: '' }),
            feature_map: Schema.Struct({
              client: Schema.Array(
                Schema.Struct({
                  features: Schema.String.annotate({ description: '' }),
                  num: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  release: Schema.String.annotate({ description: '' }),
                }),
              ).annotate({ description: '' }),
              mds: Schema.Array(
                Schema.Struct({
                  features: Schema.String.annotate({ description: '' }),
                  num: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  release: Schema.String.annotate({ description: '' }),
                }),
              ).annotate({ description: '' }),
              mgr: Schema.Array(
                Schema.Struct({
                  features: Schema.String.annotate({ description: '' }),
                  num: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  release: Schema.String.annotate({ description: '' }),
                }),
              ).annotate({ description: '' }),
              mon: Schema.Array(
                Schema.Struct({
                  features: Schema.String.annotate({ description: '' }),
                  num: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  release: Schema.String.annotate({ description: '' }),
                }),
              ).annotate({ description: '' }),
            }).annotate({ description: '' }),
            features: Schema.Struct({
              quorum_con: Schema.String.annotate({ description: '' }),
              quorum_mon: Schema.Array(Schema.String).annotate({ description: '' }),
              required_con: Schema.String.annotate({ description: '' }),
              required_mon: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description: '',
              }),
            }).annotate({ description: '' }),
            monmap: Schema.Struct({
              created: Schema.String.annotate({ description: '' }),
              epoch: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              features: Schema.Struct({
                optional: Schema.Array(Schema.String).annotate({ description: '' }),
                persistent: Schema.Array(Schema.String).annotate({ description: '' }),
              }).annotate({ description: '' }),
              fsid: Schema.String.annotate({ description: '' }),
              min_mon_release: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              min_mon_release_name: Schema.String.annotate({ description: '' }),
              modified: Schema.String.annotate({ description: '' }),
              mons: Schema.Array(
                Schema.Struct({
                  addr: Schema.String.annotate({ description: '' }),
                  name: Schema.String.annotate({ description: '' }),
                  priority: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  public_addr: Schema.String.annotate({ description: '' }),
                  public_addrs: Schema.Struct({
                    addrvec: Schema.Array(
                      Schema.Struct({
                        addr: Schema.String.annotate({ description: '' }),
                        nonce: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                        type: Schema.String.annotate({ description: '' }),
                      }),
                    ).annotate({ description: '' }),
                  }).annotate({ description: '' }),
                  rank: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                  stats: Schema.Struct({
                    num_sessions: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description: '',
                    }),
                  }).annotate({ description: '' }),
                  weight: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }),
              ).annotate({ description: '' }),
            }).annotate({ description: '' }),
            name: Schema.String.annotate({ description: '' }),
            outside_quorum: Schema.Array(Schema.String).annotate({ description: '' }),
            quorum: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: '' }),
            quorum_age: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            rank: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            state: Schema.String.annotate({ description: '' }),
            sync_provider: Schema.Array(Schema.String).annotate({ description: '' }),
          }).annotate({ description: '' }),
          out_quorum: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: '',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMotd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ expires: Schema.String, message: Schema.String, severity: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMotdClear: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMultiClusterAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_alias: Schema.String,
          hub_url: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          ssl_certificate: Schema.optionalKey(Schema.String),
          ssl_verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ttl: Schema.optionalKey(Schema.String),
          url: Schema.String,
          username: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterCheckTokenStatus: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMultiClusterDeleteClusterClusterNameClusterUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_name: Schema.String, cluster_user: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMultiClusterEditCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_alias: Schema.String,
          name: Schema.String,
          ssl_certificate: Schema.optionalKey(Schema.String),
          url: Schema.String,
          username: Schema.String,
          verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterGetConfig: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterGetPrometheusApiUrl: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMultiClusterReconnectCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_token: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          ssl_certificate: Schema.optionalKey(Schema.String),
          ssl_verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ttl: Schema.optionalKey(Schema.String),
          url: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterSecurityConfig: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMultiClusterSetConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaCluster: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ info: Schema.optionalKey(Schema.Boolean) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            backend: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  hostname: Schema.String.annotate({ description: 'Backend hostname' }),
                  ip: Schema.String.annotate({ description: 'Backend IP address' }),
                  port: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Backend port' }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Backend daemon status' }),
                  ),
                }),
              ).annotate({ description: 'List of NFS backend daemons' }),
            ),
            deployment_type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Deployment type (standalone, active-active, or active-passive)',
              }),
            ),
            enable_nfsv3: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether NFSv3 is enabled for the cluster' }),
            ),
            enable_rdma: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether RDMA transport is enabled for the cluster',
              }),
            ),
            error: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Error encountered while fetching the cluster info',
              }),
            ),
            ingress_mode: Schema.optionalKey(
              Schema.String.annotate({ description: 'Ingress mode' }),
            ),
            monitor_port: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Monitor port' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Cluster identifier' })),
            placement: Schema.optionalKey(
              Schema.Struct({
                count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of daemons',
                  }),
                ),
                hosts: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'List of hosts' }),
                ),
                label: Schema.optionalKey(Schema.String.annotate({ description: 'Host label' })),
              }).annotate({ description: 'Orchestrator placement specification' }),
            ),
            port: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Ingress port' }),
            ),
            virtual_ip: Schema.optionalKey(
              Schema.String.annotate({ description: 'Virtual IP address' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNfsGaneshaCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bind_addrs: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'Host to IP bind address mappings',
            }),
          ),
          cluster_id: Schema.String.annotate({ description: 'Cluster identifier' }),
          enable_nfsv3: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable NFSv3 protocol' }),
          ),
          enable_rdma: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable NFS over RDMA' }),
          ),
          ingress: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enable ingress' })),
          ingress_mode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
            }),
          ),
          ingress_placement: Schema.optionalKey(
            Schema.String.annotate({ description: 'Ingress placement spec' }),
          ),
          monitoring_addrs: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'Host to IP monitoring address mappings',
            }),
          ),
          monitoring_port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Monitoring port' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Public networks' }),
          ),
          placement: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
            }),
          ),
          port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Port to use' }),
          ),
          rdma_port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'RDMA port' }),
          ),
          virtual_ip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Virtual IP for ingress' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaClusterClusterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backend: Schema.Array(
            Schema.Struct({
              hostname: Schema.String.annotate({ description: 'Backend hostname' }),
              ip: Schema.String.annotate({ description: 'Backend IP address' }),
              port: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Backend port' }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'Backend daemon status' }),
              ),
            }),
          ).annotate({ description: 'List of NFS backend daemons' }),
          deployment_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Deployment type (standalone, active-active, or active-passive)',
            }),
          ),
          enable_nfsv3: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether NFSv3 is enabled for the cluster' }),
          ),
          enable_rdma: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether RDMA transport is enabled for the cluster',
            }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Error encountered while fetching the cluster info',
            }),
          ),
          ingress_mode: Schema.optionalKey(Schema.String.annotate({ description: 'Ingress mode' })),
          monitor_port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Monitor port' }),
          ),
          name: Schema.String.annotate({ description: 'Cluster identifier' }),
          placement: Schema.Struct({
            count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of daemons' }),
            ),
            hosts: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'List of hosts' }),
            ),
            label: Schema.optionalKey(Schema.String.annotate({ description: 'Host label' })),
          }).annotate({ description: 'Orchestrator placement specification' }),
          port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Ingress port' }),
          ),
          virtual_ip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Virtual IP address' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNfsGaneshaClusterClusterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            access_type: Schema.optionalKey(
              Schema.String.annotate({ description: 'Export access type' }),
            ),
            clients: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  access_type: Schema.String.annotate({ description: 'Client access type' }),
                  addresses: Schema.Array(Schema.String).annotate({
                    description: 'list of IP addresses',
                  }),
                  squash: Schema.String.annotate({ description: 'Client squash policy' }),
                }),
              ).annotate({ description: 'List of client configurations' }),
            ),
            cluster_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Cluster identifier' }),
            ),
            export_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Export ID' }),
            ),
            fsal: Schema.optionalKey(
              Schema.Struct({
                fs_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'CephFS filesystem name' }),
                ),
                name: Schema.String.annotate({ description: 'name of FSAL' }),
                sec_label_xattr: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of xattr for security label' }),
                ),
                user_id: Schema.optionalKey(Schema.String.annotate({ description: 'User id' })),
              }).annotate({ description: 'FSAL configuration' }),
            ),
            path: Schema.optionalKey(Schema.String.annotate({ description: 'Export path' })),
            protocols: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description: 'List of protocol types',
              }),
            ),
            pseudo: Schema.optionalKey(Schema.String.annotate({ description: 'Pseudo FS path' })),
            security_label: Schema.optionalKey(
              Schema.String.annotate({ description: 'Security label' }),
            ),
            squash: Schema.optionalKey(
              Schema.String.annotate({ description: 'Export squash policy' }),
            ),
            transports: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'List of transport types' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNfsGaneshaExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_type: Schema.String.annotate({ description: 'Export access type' }),
          clients: Schema.Array(
            Schema.Struct({
              access_type: Schema.String.annotate({ description: 'Client access type' }),
              addresses: Schema.Array(Schema.String).annotate({
                description: 'list of IP addresses',
              }),
              squash: Schema.String.annotate({ description: 'Client squash policy' }),
            }),
          ).annotate({ description: 'List of client configurations' }),
          cluster_id: Schema.String.annotate({ description: 'Cluster identifier' }),
          fsal: Schema.Struct({
            fs_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'CephFS filesystem name' }),
            ),
            name: Schema.String.annotate({ description: 'name of FSAL' }),
            sec_label_xattr: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of xattr for security label' }),
            ),
          }).annotate({ description: 'FSAL configuration' }),
          path: Schema.String.annotate({ description: 'Export path' }),
          protocols: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of protocol types',
          }),
          pseudo: Schema.String.annotate({ description: 'Pseudo FS path' }),
          security_label: Schema.String.annotate({ description: 'Security label' }),
          squash: Schema.String.annotate({ description: 'Export squash policy' }),
          transports: Schema.Array(Schema.String).annotate({
            description: 'List of transport types',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_type: Schema.String.annotate({ description: 'Export access type' }),
          clients: Schema.Array(
            Schema.Struct({
              access_type: Schema.String.annotate({ description: 'Client access type' }),
              addresses: Schema.Array(Schema.String).annotate({
                description: 'list of IP addresses',
              }),
              squash: Schema.String.annotate({ description: 'Client squash policy' }),
            }),
          ).annotate({ description: 'List of client configurations' }),
          cluster_id: Schema.String.annotate({ description: 'Cluster identifier' }),
          export_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Export ID' }),
          fsal: Schema.Struct({
            fs_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'CephFS filesystem name' }),
            ),
            name: Schema.String.annotate({ description: 'name of FSAL' }),
            sec_label_xattr: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of xattr for security label' }),
            ),
            user_id: Schema.optionalKey(Schema.String.annotate({ description: 'User id' })),
          }).annotate({ description: 'FSAL configuration' }),
          path: Schema.String.annotate({ description: 'Export path' }),
          protocols: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of protocol types',
          }),
          pseudo: Schema.String.annotate({ description: 'Pseudo FS path' }),
          security_label: Schema.String.annotate({ description: 'Security label' }),
          squash: Schema.String.annotate({ description: 'Export squash policy' }),
          transports: Schema.Array(Schema.String).annotate({
            description: 'List of transport types',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, export_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_type: Schema.String.annotate({ description: 'Export access type' }),
          clients: Schema.Array(
            Schema.Struct({
              access_type: Schema.String.annotate({ description: 'Client access type' }),
              addresses: Schema.Array(Schema.String).annotate({
                description: 'list of IP addresses',
              }),
              squash: Schema.String.annotate({ description: 'Client squash policy' }),
            }),
          ).annotate({ description: 'List of client configurations' }),
          cluster_id: Schema.String.annotate({ description: 'Cluster identifier' }),
          export_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Export ID' }),
          fsal: Schema.Struct({
            fs_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'CephFS filesystem name' }),
            ),
            name: Schema.String.annotate({ description: 'name of FSAL' }),
            sec_label_xattr: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of xattr for security label' }),
            ),
            user_id: Schema.optionalKey(Schema.String.annotate({ description: 'User id' })),
          }).annotate({ description: 'FSAL configuration' }),
          path: Schema.String.annotate({ description: 'Export path' }),
          protocols: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of protocol types',
          }),
          pseudo: Schema.String.annotate({ description: 'Pseudo FS path' }),
          security_label: Schema.String.annotate({ description: 'Security label' }),
          squash: Schema.String.annotate({ description: 'Export squash policy' }),
          transports: Schema.Array(Schema.String).annotate({
            description: 'List of transport types',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          export_id: Schema.Number.check(Schema.isInt()),
          access_type: Schema.String.annotate({ description: 'Export access type' }),
          clients: Schema.Array(
            Schema.Struct({
              access_type: Schema.String.annotate({ description: 'Client access type' }),
              addresses: Schema.Array(Schema.String).annotate({
                description: 'list of IP addresses',
              }),
              squash: Schema.String.annotate({ description: 'Client squash policy' }),
            }),
          ).annotate({ description: 'List of client configurations' }),
          fsal: Schema.Struct({
            fs_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'CephFS filesystem name' }),
            ),
            name: Schema.String.annotate({ description: 'name of FSAL' }),
            sec_label_xattr: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of xattr for security label' }),
            ),
          }).annotate({ description: 'FSAL configuration' }),
          path: Schema.String.annotate({ description: 'Export path' }),
          protocols: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of protocol types',
          }),
          pseudo: Schema.String.annotate({ description: 'Pseudo FS path' }),
          security_label: Schema.String.annotate({ description: 'Security label' }),
          squash: Schema.String.annotate({ description: 'Export squash policy' }),
          transports: Schema.Array(Schema.String).annotate({
            description: 'List of transport types',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_type: Schema.String.annotate({ description: 'Export access type' }),
          clients: Schema.Array(
            Schema.Struct({
              access_type: Schema.String.annotate({ description: 'Client access type' }),
              addresses: Schema.Array(Schema.String).annotate({
                description: 'list of IP addresses',
              }),
              squash: Schema.String.annotate({ description: 'Client squash policy' }),
            }),
          ).annotate({ description: 'List of client configurations' }),
          cluster_id: Schema.String.annotate({ description: 'Cluster identifier' }),
          export_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Export ID' }),
          fsal: Schema.Struct({
            fs_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'CephFS filesystem name' }),
            ),
            name: Schema.String.annotate({ description: 'name of FSAL' }),
            sec_label_xattr: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of xattr for security label' }),
            ),
            user_id: Schema.optionalKey(Schema.String.annotate({ description: 'User id' })),
          }).annotate({ description: 'FSAL configuration' }),
          path: Schema.String.annotate({ description: 'Export path' }),
          protocols: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of protocol types',
          }),
          pseudo: Schema.String.annotate({ description: 'Pseudo FS path' }),
          security_label: Schema.String.annotate({ description: 'Security label' }),
          squash: Schema.String.annotate({ description: 'Export squash policy' }),
          transports: Schema.Array(Schema.String).annotate({
            description: 'List of transport types',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          export_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGateway: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayGroup: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayIoStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Enable IO statistics collection' }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayListenerInfoNqn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayLogLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayLogLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          log_level: Schema.String.annotate({ description: 'Log level' }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayRefreshNetwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          nqn: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'NVMeoF subsystem NQN',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayThreadStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSpdkLogLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all_log_flags: Schema.optionalKey(Schema.Boolean),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSpdkLogLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extra_log_flags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Extra log flags' }),
          ),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          log_level: Schema.optionalKey(Schema.String.annotate({ description: 'SPDK log level' })),
          print_level: Schema.optionalKey(
            Schema.String.annotate({ description: 'SPDK print level' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSpdkLogLevelDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extra_log_flags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Extra log flags' }),
          ),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.optionalKey(Schema.String),
          serial_number: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhchap_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subsystem DH-HMAC-CHAP key' }),
          ),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          max_namespaces: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of namespaces',
            }),
          ),
          model_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subsystem model name' }),
          ),
          network_mask: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Network mask to automatically create listeners',
            }),
          ),
          no_group_append: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Do not append gateway group name to the NQN' }),
          nqn: Schema.String.annotate({ description: 'NVMeoF subsystem NQN' }),
          port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Port to use for the created listeners',
            }),
          ),
          secure_listeners: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Make all the auto-listeners for this subsystem secure' }),
          serial_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subsystem serial number' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          use_group_config_network_masks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnChangeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          dhchap_key: Schema.String.annotate({ description: 'Subsystem DH-HMAC-CHAP key' }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          dhchap_controller_key: Schema.optionalKey(Schema.String),
          dhchap_key: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          host_nqn: Schema.String.annotate({
            description: 'NVMeoF host NQN. Use "*" to allow any host.',
          }),
          psk: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnHostHostNqn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          host_nqn: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
          keep_connections: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          host_nqn: Schema.String,
          dhchap_controller_key: Schema.String.annotate({
            description: 'Host DH-HMAC-CHAP controller key',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnChangeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          host_nqn: Schema.String,
          dhchap_key: Schema.String.annotate({ description: 'Host DH-HMAC-CHAP key' }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnDelControllerKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          host_nqn: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnDelKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          host_nqn: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnListener: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnListener: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          adrfam: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'NVMeoF address family (0 - IPv4, 1 - IPv6)' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Allow contradiction in security with existing listeners',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          host_name: Schema.String.annotate({ description: 'NVMeoF hostname' }),
          secure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Use a secure channel',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.String.annotate({ description: 'NVMeoF transport address' }),
          trsvcid: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'NVMeoF transport service port',
            }),
          ),
          verify_host_name: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: "Fail if the host name doesn't match the gateway's host name",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          host_name: Schema.String,
          traddr: Schema.String,
          trsvcid: Schema.Number.check(Schema.isInt()),
          adrfam: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force: Schema.optionalKey(Schema.Boolean),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          block_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(512)))
            .annotate({ description: 'NVMeoF namespace block size' }),
          create_image: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Create RBD image' }),
          disable_auto_resize: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ).annotate({ description: 'Disable auto resize' }),
          encryption_algorithm: Schema.optionalKey(
            Schema.String.annotate({ description: 'Algorithm to use for encryption' }),
          ),
          encryption_format: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas',
            }),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Force create namespace even it image is used by other namespace',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          key_id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Key ID(s) to use for encryption pass phrases, separated by commas',
            }),
          ),
          load_balancing_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Load balancing group' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gateway location for namespace' }),
          ),
          no_auto_visible: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Namespace will be visible only for the allowed hosts' }),
          nsid: Schema.optionalKey(Schema.String.annotate({ description: 'Namespace ID' })),
          rados_namespace: Schema.optionalKey(
            Schema.String.annotate({ description: 'RADOS namespace name' }),
          ),
          rbd_data_pool: Schema.optionalKey(
            Schema.String.annotate({ description: 'RBD data pool name' }),
          ),
          rbd_image_name: Schema.String.annotate({ description: 'RBD image name' }),
          rbd_image_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'RBD image size' }),
          ),
          rbd_pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('rbd'))).annotate({
            description: 'RBD pool name',
          }),
          read_only: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ).annotate({ description: 'Read only namespace' }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Deprecated. Use `rbd_image_size` instead',
            }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          trash_image: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Trash the RBD image when namespace is removed' }),
          uuid: Schema.optionalKey(Schema.String.annotate({ description: 'UUID' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceListHosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceListLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          force: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          load_balancing_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Load balancing group' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: 'Namespace location' }),
          ),
          r_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read MB/s' }),
          ),
          rbd_image_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'RBD image size' }),
          ),
          rw_ios_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read/Write IOPS' }),
          ),
          rw_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read/Write MB/s' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          trash_image: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Trash RBD image after removing namespace' }),
          ),
          w_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Write MB/s' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidAddHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow adding the host to the namespace even if the host has no access to the subsystem',
            }),
          ),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          host_nqn: Schema.String.annotate({
            description: 'NVMeoF host NQN. Use "*" to allow any host.',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          load_balancing_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Load balancing group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          location: Schema.String.annotate({ description: 'Gateway location for namespace' }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          auto_visible: Schema.Boolean.annotate({ description: 'True if visible to all hosts' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'True if visible to all hosts',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidDelHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          host_nqn: Schema.String.annotate({
            description: 'NVMeoF host NQN. Use "*" to allow any host.',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceNsidIoStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidRefreshSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidResize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          rbd_image_size: Schema.Number.check(Schema.isInt()).annotate({
            description: 'RBD image size',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          auto_resize_enabled: Schema.Boolean.annotate({
            description: 'Enable or disable auto resize of namespace when RBD image is resized',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetQos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Set QOS limits even if they were changed by RBD',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          r_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read MB/s' }),
          ),
          rw_ios_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read/Write IOPS' }),
          ),
          rw_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read/Write MB/s' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          w_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Write MB/s' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          rbd_trash_image_on_delete: Schema.Boolean.annotate({ description: 'True if active' }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidUnpin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          nsid: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          use_group_config_network_masks: Schema.Boolean.annotate({
            description: 'Enable or disable the group config network mask',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.String, method: Schema.String, tracking_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdFlags: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ list_of_flags: Schema.Array(Schema.String).annotate({ description: '' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdFlags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flags: Schema.Array(Schema.String).annotate({
            description:
              'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ list_of_flags: Schema.Array(Schema.String).annotate({ description: '' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdFlagsIndividual: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flags: Schema.Array(Schema.String).annotate({ description: 'List of active flags' }),
          osd: Schema.Number.check(Schema.isInt()).annotate({ description: 'OSD ID' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdFlagsIndividual: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flags: Schema.Struct({
            nodown: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Sets/unsets `nodown`' }),
            ),
            noin: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Sets/unsets `noin`' }),
            ),
            noout: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Sets/unsets `noout`' }),
            ),
            noup: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Sets/unsets `noup`' }),
            ),
          }).annotate({
            description:
              'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
          }),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of OSD ids the flags should be applied to.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          added: Schema.Array(Schema.String).annotate({ description: 'List of added flags' }),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of updated OSDs',
          }),
          removed: Schema.Array(Schema.String).annotate({ description: 'List of removed flags' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSafeToDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ svc_ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSafeToDestroy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: '' }),
          is_safe_to_destroy: Schema.Boolean.annotate({ description: 'Is OSD safe to destroy?' }),
          missing_stats: Schema.Array(Schema.String).annotate({ description: '' }),
          safe_to_destroy: Schema.Array(Schema.String).annotate({
            description: 'Is OSD safe to destroy?',
          }),
          stored_pgs: Schema.Array(Schema.String).annotate({
            description: 'Stored Pool groups in Osd',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSettings: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOsdSvcId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdSvcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ svc_id: Schema.String, device_class: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOsdSvcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          svc_id: Schema.String,
          preserve_id: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdDestroy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdDevices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdHistogram: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdSvcIdMark: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String, action: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdPurge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdReweight: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String, weight: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdScrub: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ svc_id: Schema.String, deep: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdSmart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCounters: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mon.a': Schema.Struct({
            '.cache_bytes': Schema.Struct({
              description: Schema.String.annotate({ description: '' }),
              nick: Schema.String.annotate({ description: '' }),
              priority: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              type: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              units: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              value: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }).annotate({ description: '' }),
          }).annotate({ description: 'Service ID' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMdsServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMgrServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMonServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersOsdServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersRbdMirrorServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersRgwServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersTcmuRunnerServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attrs: Schema.optionalKey(Schema.String),
          stats: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            application_metadata: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: '' }),
            ),
            auid: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            cache_min_evict_age: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            cache_min_flush_age: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            cache_mode: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            cache_target_dirty_high_ratio_micro: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            cache_target_dirty_ratio_micro: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            cache_target_full_ratio_micro: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            create_time: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            crush_rule: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            erasure_code_profile: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            expected_num_objects: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            fast_read: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
            flags: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            flags_names: Schema.optionalKey(Schema.String.annotate({ description: 'flags name' })),
            grade_table: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: '' }),
            ),
            hit_set_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            hit_set_grade_decay_rate: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            hit_set_params: Schema.optionalKey(
              Schema.Struct({ type: Schema.String.annotate({ description: '' }) }).annotate({
                description: '',
              }),
            ),
            hit_set_period: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            hit_set_search_last_n: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            last_change: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            last_force_op_resend: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            last_force_op_resend_preluminous: Schema.optionalKey(
              Schema.String.annotate({ description: '' }),
            ),
            last_force_op_resend_prenautilus: Schema.optionalKey(
              Schema.String.annotate({ description: '' }),
            ),
            last_pg_merge_meta: Schema.optionalKey(
              Schema.Struct({
                last_epoch_clean: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                last_epoch_started: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                ready_epoch: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                source_pgid: Schema.String.annotate({ description: '' }),
                source_version: Schema.String.annotate({ description: '' }),
                target_version: Schema.String.annotate({ description: '' }),
              }).annotate({ description: '' }),
            ),
            min_read_recency_for_promote: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            min_size: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            min_write_recency_for_promote: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            object_hash: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            options: Schema.optionalKey(
              Schema.Struct({
                pg_num_max: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                pg_num_min: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              }).annotate({ description: '' }),
            ),
            pg_autoscale_mode: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            pg_num: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            pg_num_pending: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            pg_num_target: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            pg_placement_num: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            pg_placement_num_target: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            pool: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'pool id' }),
            ),
            pool_name: Schema.optionalKey(Schema.String.annotate({ description: 'pool name' })),
            pool_snaps: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: '' }),
            ),
            quota_max_bytes: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            quota_max_objects: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            read_tier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            removed_snaps: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: '' }),
            ),
            size: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'pool size' }),
            ),
            snap_epoch: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            snap_mode: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            snap_seq: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            stripe_width: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            target_max_bytes: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            target_max_objects: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            tier_of: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
            tiers: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
            type: Schema.optionalKey(Schema.String.annotate({ description: 'type of pool' })),
            use_gmt_hitset: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
            write_tier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('rbd-mirror'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          attrs: Schema.optionalKey(Schema.String),
          stats: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          application_metadata: Schema.optionalKey(Schema.String),
          configuration: Schema.optionalKey(Schema.String),
          flags: Schema.optionalKey(Schema.String),
          rbd_mirroring: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPoolPoolName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPoolPoolNameConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPoolPoolNameMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          autoscale_mode: Schema.optionalKey(Schema.String),
          bulk: Schema.optionalKey(Schema.String),
          crimson: Schema.optionalKey(Schema.String),
          enable_ec_optimizations: Schema.optionalKey(Schema.String),
          erasure_code_profile: Schema.optionalKey(Schema.String),
          expected_num_objects: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_pg_limit: Schema.optionalKey(Schema.String),
          pg_num: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pg_num_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pg_num_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pgp_num: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pool_type: Schema.optionalKey(Schema.String),
          rule: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          target_size_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          target_size_ratio: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          yes_i_really_mean_it: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_filter: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusAlertgroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_filter: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusData: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusNotifications: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusPrometheusQueryData: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPrometheusRemoveRemoteWrite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusRules: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPrometheusSetRemoteWrite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remote_write_allowed_metrics: Schema.String,
          remote_write_url: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPrometheusSilence: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPrometheusSilenceSId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ s_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusSilences: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          detailed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Account name' }),
          daemon_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the daemon' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email' })),
          max_access_keys: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max access keys' }),
          ),
          max_buckets: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max buckets' }),
          ),
          max_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max groups' }),
          ),
          max_roles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max roles' }),
          ),
          max_users: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max users' }),
          ),
          tenant: Schema.optionalKey(Schema.String.annotate({ description: 'Tenant' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_name: Schema.String.annotate({ description: 'Account name' }),
          daemon_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the daemon' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email' })),
          max_access_keys: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max access keys' }),
          ),
          max_buckets: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max buckets' }),
          ),
          max_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max groups' }),
          ),
          max_roles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max roles' }),
          ),
          max_users: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max users' }),
          ),
          tenant: Schema.optionalKey(Schema.String.annotate({ description: 'Tenant' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          enabled: Schema.String,
          max_objects: Schema.String.annotate({ description: 'Max objects' }),
          max_size: Schema.String.annotate({ description: 'Max size' }),
          quota_type: Schema.String.annotate({ description: 'Quota type' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdQuotaStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          quota_status: Schema.String.annotate({ description: 'Quota status' }),
          quota_type: Schema.String.annotate({ description: 'Quota type' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          max_session_duration: Schema.String,
          role_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          role_assume_policy_doc: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          role_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          role_path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          account_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountIdRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          account_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleNamePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ role_name: Schema.String, account_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccountsAccountIdRolesRoleNamePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          account_id: Schema.String,
          policy_doc: Schema.String.annotate({ description: 'Policy document JSON' }),
          policy_name: Schema.String.annotate({ description: 'Policy name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          policy_name: Schema.String,
          account_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          policy_name: Schema.String,
          account_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stats: Schema.optionalKey(Schema.Boolean),
          daemon_name: Schema.optionalKey(Schema.String),
          uid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket: Schema.String,
          bucket_policy: Schema.optionalKey(Schema.String),
          canned_acl: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          encryption_state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          encryption_type: Schema.optionalKey(Schema.String),
          key_id: Schema.optionalKey(Schema.String),
          lock_enabled: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          lock_mode: Schema.optionalKey(Schema.String),
          lock_retention_period_days: Schema.optionalKey(Schema.String),
          lock_retention_period_years: Schema.optionalKey(Schema.String),
          placement_target: Schema.optionalKey(Schema.String),
          replication: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          tags: Schema.optionalKey(Schema.String),
          uid: Schema.String,
          zonegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketDeleteEncryption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketGetEncryption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketGetEncryptionConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.optionalKey(Schema.String),
          lifecycle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          owner: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          notification: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          notification_id: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketRatelimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketSetEncryptionConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          encryption_type: Schema.optionalKey(Schema.String),
          kms_provider: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, daemon_name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket: Schema.String,
          bucket_id: Schema.String,
          bucket_policy: Schema.optionalKey(Schema.String),
          canned_acl: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          encryption_state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          encryption_type: Schema.optionalKey(Schema.String),
          key_id: Schema.optionalKey(Schema.String),
          lifecycle: Schema.optionalKey(Schema.String),
          lock_mode: Schema.optionalKey(Schema.String),
          lock_retention_period_days: Schema.optionalKey(Schema.String),
          lock_retention_period_years: Schema.optionalKey(Schema.String),
          mfa_delete: Schema.optionalKey(Schema.String),
          mfa_token_pin: Schema.optionalKey(Schema.String),
          mfa_token_serial: Schema.optionalKey(Schema.String),
          replication: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          uid: Schema.optionalKey(Schema.String),
          versioning_state: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, daemon_name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketUidRatelimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, daemon_name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketUidRatelimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          enabled: Schema.String,
          max_read_bytes: Schema.String,
          max_read_ops: Schema.String,
          max_write_bytes: Schema.String,
          max_write_ops: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwDaemon: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            http_port: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'HTTP Port' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Daemon ID' })),
            port: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Port' }),
            ),
            server_hostname: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            version: Schema.optionalKey(Schema.String.annotate({ description: 'Ceph Version' })),
            zone_name: Schema.optionalKey(Schema.String.annotate({ description: 'Zone' })),
            zonegroup_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zone Group' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwDaemonSetMultisiteConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          realm_name: Schema.optionalKey(Schema.String),
          zone_name: Schema.optionalKey(Schema.String),
          zonegroup_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwDaemonSvcId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncFlow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          destination_zone: Schema.optionalKey(Schema.String),
          flow_id: Schema.String,
          flow_type: Schema.String,
          group_id: Schema.String,
          source_zone: Schema.optionalKey(Schema.String),
          zones: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow_id: Schema.String,
          flow_type: Schema.String,
          group_id: Schema.String,
          source_zone: Schema.optionalKey(Schema.String),
          destination_zone: Schema.optionalKey(Schema.String),
          zones: Schema.optionalKey(Schema.String),
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncPipe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          destination_bucket: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          destination_zones: Schema.String,
          group_id: Schema.String,
          mode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          pipe_id: Schema.String,
          source_bucket: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          source_zones: Schema.String,
          user: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncPipeGroupIdPipeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          pipe_id: Schema.String,
          source_zones: Schema.optionalKey(Schema.String),
          destination_zones: Schema.optionalKey(Schema.String),
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.optionalKey(Schema.String),
          zonegroup_name: Schema.optionalKey(Schema.String),
          all_policy: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncPolicyGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          group_id: Schema.String,
          status: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwMultisiteSyncPolicyGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          group_id: Schema.String,
          status: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncPolicyGroupGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncPolicyGroupGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ replicable: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ default: Schema.String, realm_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmGetAllRealmsInfo: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmGetRealmTokens: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwRealmImportRealmToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placement_spec: Schema.optionalKey(Schema.String),
          port: Schema.String,
          realm_token: Schema.String,
          tier_type: Schema.optionalKey(Schema.String),
          zone_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmRealmName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwRealmRealmName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm_name: Schema.String,
          default: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          new_realm_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwRealmRealmName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwSite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwTopic: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ack_level: Schema.optionalKey(Schema.String.annotate({ description: 'Amqp ack level' })),
          amqp_exchange: Schema.optionalKey(
            Schema.String.annotate({ description: 'Amqp exchange' }),
          ),
          ca_location: Schema.optionalKey(Schema.String.annotate({ description: 'Ca location' })),
          cloud_events: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ).annotate({ description: 'Cloud events' }),
          daemon_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the daemon' }),
          ),
          kafka_brokers: Schema.optionalKey(
            Schema.String.annotate({ description: 'Kafka brokers' }),
          ),
          max_retries: Schema.optionalKey(Schema.String.annotate({ description: 'Max retries' })),
          mechanism: Schema.optionalKey(Schema.String.annotate({ description: 'Mechanism' })),
          name: Schema.String.annotate({ description: 'Name of the topic' }),
          opaque_data: Schema.optionalKey(Schema.String.annotate({ description: 'OpaqueData' })),
          owner: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the owner' })),
          persistent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Persistent' }),
          policy: Schema.optionalKey(Schema.String.annotate({ description: 'Policy' })),
          push_endpoint: Schema.optionalKey(
            Schema.String.annotate({ description: 'Push Endpoint' }),
          ),
          retry_sleep_duration: Schema.optionalKey(
            Schema.String.annotate({ description: 'Retry sleep duration' }),
          ),
          time_to_live: Schema.optionalKey(Schema.String.annotate({ description: 'Time to live' })),
          use_ssl: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Use ssl',
          }),
          verify_ssl: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Verify ssl' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwTopicKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwTopicKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          detailed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_of_users: Schema.Array(Schema.String).annotate({ description: 'list of rgw users' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_key: Schema.optionalKey(Schema.String),
          account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_policies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_root_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          daemon_name: Schema.optionalKey(Schema.String),
          display_name: Schema.String,
          email: Schema.optionalKey(Schema.String),
          generate_key: Schema.optionalKey(Schema.String),
          max_buckets: Schema.optionalKey(Schema.String),
          secret_key: Schema.optionalKey(Schema.String),
          suspended: Schema.optionalKey(Schema.String),
          system: Schema.optionalKey(Schema.String),
          uid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserGetEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserRatelimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          stats: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_policies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_root_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          daemon_name: Schema.optionalKey(Schema.String),
          display_name: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          max_buckets: Schema.optionalKey(Schema.String),
          suspended: Schema.optionalKey(Schema.String),
          system: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, daemon_name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidCapability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          perm: Schema.String,
          type: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidCapability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          type: Schema.String,
          perm: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          access_key: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          generate_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('true'))),
          key_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('s3'))),
          secret_key: Schema.optionalKey(Schema.String),
          subuser: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          key_type: Schema.optionalKey(Schema.String),
          subuser: Schema.optionalKey(Schema.String),
          access_key: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUidQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, daemon_name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUidQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          enabled: Schema.String,
          max_objects: Schema.String,
          max_size_kb: Schema.Number.check(Schema.isInt()),
          quota_type: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUidRatelimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, daemon_name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUidRatelimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_read_bytes: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max_read_ops: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max_write_bytes: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max_write_ops: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidSubuser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          access: Schema.String,
          access_key: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          generate_secret: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('true'))),
          key_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('s3'))),
          secret_key: Schema.optionalKey(Schema.String),
          subuser: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidSubuserSubuser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          subuser: Schema.String,
          purge_keys: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZone: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwZone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_key: Schema.optionalKey(Schema.String),
          default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          secret_key: Schema.optionalKey(Schema.String),
          sync_from: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          sync_from_all: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          tier_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          zone_endpoints: Schema.optionalKey(Schema.String),
          zone_name: Schema.String,
          zonegroup_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneCreateSystemUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userName: Schema.String, zoneName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneGetAllZonesInfo: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneGetPoolNames: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneGetUserList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zoneName: Schema.optionalKey(Schema.String),
          realmName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneStorageClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          compression: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_pool: Schema.String,
          placement_target: Schema.String,
          storage_class: Schema.String,
          zone_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwZoneStorageClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          compression: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_pool: Schema.String,
          placement_target: Schema.String,
          storage_class: Schema.String,
          zone_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneZoneName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zone_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneZoneName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone_name: Schema.String,
          access_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          compression: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_extra_pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_pool_class: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          default: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          index_pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          master: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          new_zone_name: Schema.String,
          placement_target: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          secret_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          storage_class: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          sync_from: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          sync_from_all: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          sync_from_rm: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          tier_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          zone_endpoints: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          zonegroup_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZoneZoneName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone_name: Schema.String,
          delete_pools: Schema.String,
          pools: Schema.optionalKey(Schema.String),
          zonegroup_name: Schema.optionalKey(Schema.String),
          realm_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroup: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwZonegroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.optionalKey(Schema.String),
          master: Schema.optionalKey(Schema.String),
          realm_name: Schema.String,
          zonegroup_endpoints: Schema.optionalKey(Schema.String),
          zonegroup_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupGetAllZonegroupsInfo: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ placement_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZonegroupStorageClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placement_targets: Schema.optionalKey(Schema.String),
          zone_group: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwZonegroupStorageClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placement_targets: Schema.optionalKey(Schema.String),
          zone_group: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZonegroupStorageClassPlacementIdStorageClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placement_id: Schema.String,
          storage_class: Schema.String,
          zone_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupZonegroupName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zonegroup_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZonegroupZonegroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zonegroup_name: Schema.String,
          add_zones: Schema.optionalKey(Schema.String),
          default: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          master: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          new_zonegroup_name: Schema.String,
          placement_targets: Schema.optionalKey(Schema.String),
          realm_name: Schema.String,
          remove_zones: Schema.optionalKey(Schema.String),
          zonegroup_endpoints: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZonegroupZonegroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zonegroup_name: Schema.String,
          delete_pools: Schema.String,
          pools: Schema.optionalKey(Schema.String),
          realm_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRole: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Role Descriptions' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Role Name' })),
            scopes_permissions: Schema.optionalKey(
              Schema.Struct({
                cephfs: Schema.Array(Schema.String).annotate({ description: '' }),
              }).annotate({ description: '' }),
            ),
            system: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          scopes_permissions: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRoleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          description: Schema.optionalKey(Schema.String),
          scopes_permissions: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRoleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRoleNameClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, new_name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_name: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_name: Schema.String, service_spec: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(Schema.String),
          include_cephadm_signed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            cert_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Certificate name' }),
            ),
            common_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Certificate common name (CN)' }),
            ),
            days_to_expiration: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Days remaining until expiration',
              }),
            ),
            expiry_date: Schema.optionalKey(
              Schema.String.annotate({ description: 'Certificate expiration date' }),
            ),
            issuer: Schema.optionalKey(
              Schema.String.annotate({ description: 'Certificate issuer distinguished name' }),
            ),
            scope: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Certificate scope (SERVICE, HOST, or GLOBAL)',
              }),
            ),
            signed_by: Schema.optionalKey(
              Schema.String.annotate({ description: 'Certificate issuer (user or cephadm)' }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Certificate status (valid, expiring, expired, invalid)',
              }),
            ),
            target: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Certificate target (service name or hostname)',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificate: Schema.String.annotate({ description: 'Root CA certificate in PEM format' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificateServiceName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceKnownTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceServiceName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServiceServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_name: Schema.String, service_spec: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServiceServiceName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceServiceNameDaemons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ names: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            default: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Default Settings' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Settings Name' })),
            type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of Settings' })),
            value: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Settings Value' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSettings: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSettingsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, value: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSettingsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbCluster: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            auth_mode: Schema.optionalKey(
              Schema.String.annotate({ description: "Either 'active-directory' or 'user'" }),
            ),
            cluster_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unique identifier for the cluster' }),
            ),
            custom_dns: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of custom DNS server addresses',
              }),
            ),
            domain_settings: Schema.optionalKey(
              Schema.Struct({
                join_sources: Schema.Array(
                  Schema.Struct({
                    ref: Schema.String.annotate({
                      description: 'Reference identifier for the join auth resource',
                    }),
                    source_type: Schema.String.annotate({ description: 'resource' }),
                  }),
                ).annotate({ description: 'List of join auth sources for domain settings' }),
                realm: Schema.String.annotate({
                  description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'",
                }),
              }).annotate({
                description: 'Domain-specific settings for active-directory auth mode',
              }),
            ),
            intent: Schema.optionalKey(
              Schema.String.annotate({
                description: "Desired state of the resource, e.g., 'present' or 'removed'",
              }),
            ),
            placement: Schema.optionalKey(
              Schema.Struct({
                count: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of instances to place',
                }),
              }).annotate({ description: 'Placement configuration for the resource' }),
            ),
            public_addrs: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  address: Schema.String.annotate({
                    description:
                      "This address will be assigned to one of the host's network devices",
                  }),
                  destination: Schema.String.annotate({
                    description: 'Defines where the system will assign the managed IPs.',
                  }),
                }),
              ).annotate({ description: 'Public Address' }),
            ),
            resource_type: Schema.optionalKey(
              Schema.String.annotate({ description: 'ceph.smb.cluster' }),
            ),
            user_group_settings: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  ref: Schema.String.annotate({
                    description: 'Reference identifier for the user group resource',
                  }),
                  source_type: Schema.String.annotate({ description: 'resource' }),
                }),
              ).annotate({ description: 'User group settings for user auth mode' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_resource: Schema.String.annotate({ description: 'cluster_resource' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              resource: Schema.Struct({
                auth_mode: Schema.String.annotate({
                  description: "Either 'active-directory' or 'user'",
                }),
                cluster_id: Schema.String.annotate({
                  description: 'Unique identifier for the cluster',
                }),
                custom_dns: Schema.Array(Schema.String).annotate({
                  description: 'List of custom DNS server addresses',
                }),
                domain_settings: Schema.Struct({
                  join_sources: Schema.Array(
                    Schema.Struct({
                      ref: Schema.String.annotate({
                        description: 'Reference identifier for the join auth resource',
                      }),
                      source_type: Schema.String.annotate({ description: 'resource' }),
                    }),
                  ).annotate({ description: 'List of join auth sources for domain settings' }),
                  realm: Schema.String.annotate({
                    description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'",
                  }),
                }).annotate({
                  description: 'Domain-specific settings for active-directory auth mode',
                }),
                intent: Schema.String.annotate({
                  description: "Desired state of the resource, e.g., 'present' or 'removed'",
                }),
                placement: Schema.Struct({
                  count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of instances to place',
                  }),
                }).annotate({ description: 'Placement configuration for the resource' }),
                public_addrs: Schema.Array(
                  Schema.Struct({
                    address: Schema.String.annotate({
                      description:
                        "This address will be assigned to one of the host's network devices",
                    }),
                    destination: Schema.String.annotate({
                      description: 'Defines where the system will assign the managed IPs.',
                    }),
                  }),
                ).annotate({ description: 'Public Address' }),
                resource_type: Schema.String.annotate({ description: 'ceph.smb.cluster' }),
                user_group_settings: Schema.Array(
                  Schema.Struct({
                    ref: Schema.String.annotate({
                      description: 'Reference identifier for the user group resource',
                    }),
                    source_type: Schema.String.annotate({ description: 'resource' }),
                  }),
                ).annotate({ description: 'User group settings for user auth mode' }),
              }).annotate({ description: 'Resource' }),
              state: Schema.String.annotate({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
              success: Schema.Boolean.annotate({
                description: 'Indicates if the operation was successful',
              }),
            }),
          ).annotate({ description: 'List of operation results' }),
          success: Schema.Boolean.annotate({
            description: 'Indicates if the overall operation was successful',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbClusterClusterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_mode: Schema.String.annotate({ description: "Either 'active-directory' or 'user'" }),
          cluster_id: Schema.String.annotate({ description: 'Unique identifier for the cluster' }),
          custom_dns: Schema.Array(Schema.String).annotate({
            description: 'List of custom DNS server addresses',
          }),
          domain_settings: Schema.Struct({
            join_sources: Schema.Array(
              Schema.Struct({
                ref: Schema.String.annotate({
                  description: 'Reference identifier for the join auth resource',
                }),
                source_type: Schema.String.annotate({ description: 'resource' }),
              }),
            ).annotate({ description: 'List of join auth sources for domain settings' }),
            realm: Schema.String.annotate({
              description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'",
            }),
          }).annotate({ description: 'Domain-specific settings for active-directory auth mode' }),
          intent: Schema.String.annotate({
            description: "Desired state of the resource, e.g., 'present' or 'removed'",
          }),
          placement: Schema.Struct({
            count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of instances to place',
            }),
          }).annotate({ description: 'Placement configuration for the resource' }),
          public_addrs: Schema.Array(
            Schema.Struct({
              address: Schema.String.annotate({
                description: "This address will be assigned to one of the host's network devices",
              }),
              destination: Schema.String.annotate({
                description: 'Defines where the system will assign the managed IPs.',
              }),
            }),
          ).annotate({ description: 'Public Address' }),
          resource_type: Schema.String.annotate({ description: 'ceph.smb.cluster' }),
          user_group_settings: Schema.Array(
            Schema.Struct({
              ref: Schema.String.annotate({
                description: 'Reference identifier for the user group resource',
              }),
              source_type: Schema.String.annotate({ description: 'resource' }),
            }),
          ).annotate({ description: 'User group settings for user auth mode' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbClusterClusterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbJoinauth: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            auth: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'Password for authentication' }),
                username: Schema.String.annotate({ description: 'Username for authentication' }),
              }).annotate({ description: 'Authentication credentials' }),
            ),
            auth_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Unique identifier for the join auth resource',
              }),
            ),
            intent: Schema.optionalKey(
              Schema.String.annotate({
                description: "Desired state of the resource, e.g., 'present' or 'removed'",
              }),
            ),
            linked_to_cluster: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
              }),
            ),
            resource_type: Schema.optionalKey(
              Schema.String.annotate({ description: 'ceph.smb.join.auth' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbJoinauth: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ join_auth: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              resource: Schema.Struct({
                auth: Schema.Struct({
                  password: Schema.String.annotate({ description: 'Password for authentication' }),
                  username: Schema.String.annotate({ description: 'Username for authentication' }),
                }).annotate({ description: 'Authentication credentials' }),
                auth_id: Schema.String.annotate({
                  description: 'Unique identifier for the join auth resource',
                }),
                intent: Schema.String.annotate({
                  description: "Desired state of the resource, e.g., 'present' or 'removed'",
                }),
                linked_to_cluster: Schema.String.annotate({
                  description:
                    'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                }),
                resource_type: Schema.String.annotate({ description: 'ceph.smb.join.auth' }),
              }).annotate({ description: 'Resource' }),
              state: Schema.String.annotate({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
              success: Schema.Boolean.annotate({
                description: 'Indicates if the operation was successful',
              }),
            }),
          ).annotate({ description: 'List of operation results' }),
          success: Schema.Boolean.annotate({
            description: 'Indicates if the overall operation was successful',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbJoinauthAuthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ auth_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth: Schema.Struct({
            password: Schema.String.annotate({ description: 'Password for authentication' }),
            username: Schema.String.annotate({ description: 'Username for authentication' }),
          }).annotate({ description: 'Authentication credentials' }),
          auth_id: Schema.String.annotate({
            description: 'Unique identifier for the join auth resource',
          }),
          intent: Schema.String.annotate({
            description: "Desired state of the resource, e.g., 'present' or 'removed'",
          }),
          linked_to_cluster: Schema.String.annotate({
            description:
              'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
          }),
          resource_type: Schema.String.annotate({ description: 'ceph.smb.join.auth' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbJoinauthAuthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ auth_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          browseable: Schema.Boolean.annotate({
            description: 'Indicates if the share is browseable',
          }),
          cephfs: Schema.Struct({
            path: Schema.String.annotate({ description: 'Path within the CephFS file system' }),
            provider: Schema.String.annotate({
              description: "Provider of the CephFS share, e.g., 'samba-vfs'",
            }),
            subvolume: Schema.String.annotate({
              description: 'Subvolume within the CephFS file system',
            }),
            subvolumegroup: Schema.String.annotate({
              description: 'Subvolume Group in CephFS file system',
            }),
            volume: Schema.String.annotate({ description: 'Name of the CephFS file system' }),
          }).annotate({ description: 'Configuration for the CephFS share' }),
          cluster_id: Schema.String.annotate({ description: 'Unique identifier for the cluster' }),
          intent: Schema.String.annotate({
            description: "Desired state of the resource, e.g., 'present' or 'removed'",
          }),
          name: Schema.String.annotate({ description: 'Name of the share' }),
          read_bw_limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max read bandwidth B/s (0=disabled)',
          }),
          read_delay_max: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max read delay in seconds (0-300)',
          }),
          read_iops_limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max read IOPS (0=disabled)',
          }),
          readonly: Schema.Boolean.annotate({ description: 'Indicates if the share is read-only' }),
          resource_type: Schema.String.annotate({ description: 'ceph.smb.share' }),
          share_id: Schema.String.annotate({ description: 'Unique identifier for the share' }),
          write_bw_limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max write bandwidth B/s (0=disabled)',
          }),
          write_delay_max: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max write delay in seconds (0-300)',
          }),
          write_iops_limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max write IOPS (0=disabled)',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          share_resource: Schema.String.annotate({ description: 'share_resource' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              resource: Schema.Struct({
                browseable: Schema.Boolean.annotate({
                  description: 'Indicates if the share is browseable',
                }),
                cephfs: Schema.Struct({
                  path: Schema.String.annotate({
                    description: 'Path within the CephFS file system',
                  }),
                  provider: Schema.String.annotate({
                    description: "Provider of the CephFS share, e.g., 'samba-vfs'",
                  }),
                  subvolume: Schema.String.annotate({
                    description: 'Subvolume within the CephFS file system',
                  }),
                  subvolumegroup: Schema.String.annotate({
                    description: 'Subvolume Group in CephFS file system',
                  }),
                  volume: Schema.String.annotate({ description: 'Name of the CephFS file system' }),
                }).annotate({ description: 'Configuration for the CephFS share' }),
                cluster_id: Schema.String.annotate({
                  description: 'Unique identifier for the cluster',
                }),
                intent: Schema.String.annotate({
                  description: "Desired state of the resource, e.g., 'present' or 'removed'",
                }),
                name: Schema.String.annotate({ description: 'Name of the share' }),
                read_bw_limit: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'QoS: max read bandwidth B/s (0=disabled)',
                }),
                read_delay_max: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'QoS: max read delay in seconds (0-300)',
                }),
                read_iops_limit: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'QoS: max read IOPS (0=disabled)',
                }),
                readonly: Schema.Boolean.annotate({
                  description: 'Indicates if the share is read-only',
                }),
                resource_type: Schema.String.annotate({ description: 'ceph.smb.share' }),
                share_id: Schema.String.annotate({
                  description: 'Unique identifier for the share',
                }),
                write_bw_limit: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'QoS: max write bandwidth B/s (0=disabled)',
                }),
                write_delay_max: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'QoS: max write delay in seconds (0-300)',
                }),
                write_iops_limit: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'QoS: max write IOPS (0=disabled)',
                }),
              }).annotate({ description: 'Resource' }),
              state: Schema.String.annotate({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
              success: Schema.Boolean.annotate({
                description: 'Indicates if the operation was successful',
              }),
            }),
          ).annotate({ description: 'List of operation results' }),
          success: Schema.Boolean.annotate({
            description: 'Indicates if the overall operation was successful',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSmbShareQos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String.annotate({ description: 'Unique identifier for the cluster' }),
          read_bw_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max read bandwidth B/s (0=disabled)',
            }),
          ),
          read_delay_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max read delay in seconds (0-300)',
            }),
          ),
          read_iops_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max read IOPS (0=disabled, 0-1000000)',
            }),
          ),
          share_id: Schema.String.annotate({ description: 'Unique identifier for the share' }),
          write_bw_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max write bandwidth B/s (0=disabled)',
            }),
          ),
          write_delay_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max write delay in seconds (0-300)',
            }),
          ),
          write_iops_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max write IOPS (0=disabled, 0-1000000)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbShareClusterIdShareId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, share_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          browseable: Schema.Boolean.annotate({
            description: 'Indicates if the share is browseable',
          }),
          cephfs: Schema.Struct({
            path: Schema.String.annotate({ description: 'Path within the CephFS file system' }),
            provider: Schema.String.annotate({
              description: "Provider of the CephFS share, e.g., 'samba-vfs'",
            }),
            subvolume: Schema.String.annotate({
              description: 'Subvolume within the CephFS file system',
            }),
            subvolumegroup: Schema.String.annotate({
              description: 'Subvolume Group in CephFS file system',
            }),
            volume: Schema.String.annotate({ description: 'Name of the CephFS file system' }),
          }).annotate({ description: 'Configuration for the CephFS share' }),
          cluster_id: Schema.String.annotate({ description: 'Unique identifier for the cluster' }),
          intent: Schema.String.annotate({
            description: "Desired state of the resource, e.g., 'present' or 'removed'",
          }),
          name: Schema.String.annotate({ description: 'Name of the share' }),
          read_bw_limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max read bandwidth B/s (0=disabled)',
          }),
          read_delay_max: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max read delay in seconds (0-300)',
          }),
          read_iops_limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max read IOPS (0=disabled)',
          }),
          readonly: Schema.Boolean.annotate({ description: 'Indicates if the share is read-only' }),
          resource_type: Schema.String.annotate({ description: 'ceph.smb.share' }),
          share_id: Schema.String.annotate({ description: 'Unique identifier for the share' }),
          write_bw_limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max write bandwidth B/s (0=disabled)',
          }),
          write_delay_max: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max write delay in seconds (0-300)',
          }),
          write_iops_limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'QoS: max write IOPS (0=disabled)',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbShareClusterIdShareId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, share_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbUsersgroups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            intent: Schema.optionalKey(
              Schema.String.annotate({
                description: "Desired state of the resource, e.g., 'present' or 'removed'",
              }),
            ),
            linked_to_cluster: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
              }),
            ),
            resource_type: Schema.optionalKey(
              Schema.String.annotate({ description: 'ceph.smb.usersgroups' }),
            ),
            users_groups_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A short string identifying the usersgroups resource',
              }),
            ),
            values: Schema.optionalKey(
              Schema.Struct({
                groups: Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({ description: 'The name of the group' }),
                  }),
                ).annotate({ description: 'List of group objects, each containing a name' }),
                users: Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({ description: 'The user name' }),
                    password: Schema.String.annotate({ description: 'The password for the user' }),
                  }),
                ).annotate({
                  description: 'List of user objects, each containing a name and password',
                }),
              }).annotate({
                description: 'Required object containing users and groups information',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbUsersgroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ usersgroups: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              resource: Schema.Struct({
                results: Schema.Array(
                  Schema.Struct({
                    resource: Schema.Struct({
                      auth: Schema.Struct({
                        password: Schema.String.annotate({
                          description: 'Password for authentication',
                        }),
                        username: Schema.String.annotate({
                          description: 'Username for authentication',
                        }),
                      }).annotate({ description: 'Authentication credentials' }),
                      auth_id: Schema.String.annotate({
                        description: 'Unique identifier for the join auth resource',
                      }),
                      intent: Schema.String.annotate({
                        description: "Desired state of the resource, e.g., 'present' or 'removed'",
                      }),
                      linked_to_cluster: Schema.String.annotate({
                        description:
                          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                      }),
                      resource_type: Schema.String.annotate({ description: 'ceph.smb.join.auth' }),
                    }).annotate({ description: 'Resource' }),
                    state: Schema.String.annotate({
                      description:
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                    }),
                    success: Schema.Boolean.annotate({
                      description: 'Indicates if the operation was successful',
                    }),
                  }),
                ).annotate({ description: 'List of operation results' }),
                success: Schema.Boolean.annotate({
                  description: 'Indicates if the overall operation was successful',
                }),
              }).annotate({ description: 'Resource' }),
              state: Schema.String.annotate({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
              success: Schema.Boolean.annotate({
                description: 'Indicates if the operation was successful',
              }),
            }),
          ).annotate({ description: 'List of operation results' }),
          success: Schema.Boolean.annotate({
            description: 'Indicates if the overall operation was successful',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbUsersgroupsUsersGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ users_groups_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intent: Schema.String.annotate({
            description: "Desired state of the resource, e.g., 'present' or 'removed'",
          }),
          linked_to_cluster: Schema.String.annotate({
            description:
              'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
          }),
          resource_type: Schema.String.annotate({ description: 'ceph.smb.usersgroups' }),
          users_groups_id: Schema.String.annotate({
            description: 'A short string identifying the usersgroups resource',
          }),
          values: Schema.Struct({
            groups: Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The name of the group' }),
              }),
            ).annotate({ description: 'List of group objects, each containing a name' }),
            users: Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The user name' }),
                password: Schema.String.annotate({ description: 'The password for the user' }),
              }),
            ).annotate({
              description: 'List of user objects, each containing a name and password',
            }),
          }).annotate({ description: 'Required object containing users and groups information' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbUsersgroupsUsersGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ users_groups_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSummary: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          executing_tasks: Schema.Array(Schema.String).annotate({ description: '' }),
          finished_tasks: Schema.Array(
            Schema.Struct({
              begin_time: Schema.String.annotate({ description: '' }),
              duration: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              end_time: Schema.String.annotate({ description: '' }),
              exception: Schema.String.annotate({ description: '' }),
              metadata: Schema.Struct({
                pool: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              }).annotate({ description: '' }),
              name: Schema.String.annotate({ description: '' }),
              progress: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              ret_value: Schema.String.annotate({ description: '' }),
              success: Schema.Boolean.annotate({ description: '' }),
            }),
          ).annotate({ description: '' }),
          have_mon_connection: Schema.String.annotate({ description: '' }),
          health_status: Schema.String.annotate({ description: '' }),
          mgr_host: Schema.String.annotate({ description: '' }),
          mgr_id: Schema.String.annotate({ description: '' }),
          rbd_mirroring: Schema.Struct({
            errors: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            warnings: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          }).annotate({ description: '' }),
          version: Schema.String.annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTask: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          executing_tasks: Schema.String.annotate({ description: 'ongoing executing tasks' }),
          finished_tasks: Schema.Array(
            Schema.Struct({
              begin_time: Schema.String.annotate({ description: 'Task begin time' }),
              duration: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              end_time: Schema.String.annotate({ description: 'Task end time' }),
              exception: Schema.Boolean.annotate({ description: '' }),
              metadata: Schema.Struct({
                pool: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              }).annotate({ description: '' }),
              name: Schema.String.annotate({ description: 'finished tasks name' }),
              progress: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Progress of tasks',
              }),
              ret_value: Schema.Boolean.annotate({ description: '' }),
              success: Schema.Boolean.annotate({ description: '' }),
            }),
          ).annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTelemetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          license_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTelemetryReport: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_report: Schema.String.annotate({ description: '' }),
          report: Schema.Struct({
            balancer: Schema.Struct({
              active: Schema.Boolean.annotate({ description: '' }),
              mode: Schema.String.annotate({ description: '' }),
            }).annotate({ description: '' }),
            channels: Schema.Array(Schema.String).annotate({ description: '' }),
            channels_available: Schema.Array(Schema.String).annotate({ description: '' }),
            config: Schema.Struct({
              active_changed: Schema.Array(Schema.String).annotate({ description: '' }),
              cluster_changed: Schema.Array(Schema.String).annotate({ description: '' }),
            }).annotate({ description: '' }),
            crashes: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: '',
            }),
            created: Schema.String.annotate({ description: '' }),
            crush: Schema.Struct({
              bucket_algs: Schema.Struct({
                straw2: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              }).annotate({ description: '' }),
              bucket_sizes: Schema.Struct({
                '1': Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                '3': Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              }).annotate({ description: '' }),
              bucket_types: Schema.Struct({
                '1': Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                '11': Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              }).annotate({ description: '' }),
              compat_weight_set: Schema.Boolean.annotate({ description: '' }),
              device_classes: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description: '',
              }),
              num_buckets: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_devices: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_rules: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_types: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_weight_sets: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              tunables: Schema.Struct({
                allowed_bucket_algs: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                choose_local_fallback_tries: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                choose_local_tries: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                choose_total_tries: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                chooseleaf_descend_once: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                chooseleaf_stable: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                chooseleaf_vary_r: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                has_v2_rules: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                has_v3_rules: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                has_v4_buckets: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                has_v5_rules: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                legacy_tunables: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                minimum_required_version: Schema.String.annotate({ description: '' }),
                optimal_tunables: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                profile: Schema.String.annotate({ description: '' }),
                require_feature_tunables: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                require_feature_tunables2: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                require_feature_tunables3: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                require_feature_tunables5: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                straw_calc_version: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
              }).annotate({ description: '' }),
            }).annotate({ description: '' }),
            fs: Schema.Struct({
              count: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              feature_flags: Schema.Struct({
                enable_multiple: Schema.Boolean.annotate({ description: '' }),
                ever_enabled_multiple: Schema.Boolean.annotate({ description: '' }),
              }).annotate({ description: '' }),
              filesystems: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description: '',
              }),
              num_standby_mds: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              total_num_mds: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }).annotate({ description: '' }),
            hosts: Schema.Struct({
              num: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_with_mds: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_with_mgr: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_with_mon: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              num_with_osd: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }).annotate({ description: '' }),
            leaderboard: Schema.Boolean.annotate({ description: '' }),
            license: Schema.String.annotate({ description: '' }),
            metadata: Schema.Struct({
              mon: Schema.Struct({
                arch: Schema.Struct({
                  x86_64: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }).annotate({ description: '' }),
                ceph_version: Schema.Struct({
                  'ceph version 16.0.0-3151-gf202994fcf': Schema.Number.check(
                    Schema.isInt(),
                  ).annotate({ description: '' }),
                }).annotate({ description: '' }),
                cpu: Schema.Struct({
                  'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': Schema.Number.check(
                    Schema.isInt(),
                  ).annotate({ description: '' }),
                }).annotate({ description: '' }),
                distro: Schema.Struct({
                  centos: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }).annotate({ description: '' }),
                distro_description: Schema.Struct({
                  'CentOS Linux 8 (Core)': Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                }).annotate({ description: '' }),
                kernel_description: Schema.Struct({
                  '#1 SMP Wed Jul 1 19:53:01 UTC 2020': Schema.Number.check(
                    Schema.isInt(),
                  ).annotate({ description: '' }),
                }).annotate({ description: '' }),
                kernel_version: Schema.Struct({
                  '5.7.7-200.fc32.x86_64': Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                }).annotate({ description: '' }),
                os: Schema.Struct({
                  Linux: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }).annotate({ description: '' }),
              }).annotate({ description: '' }),
              osd: Schema.Struct({
                arch: Schema.Struct({
                  x86_64: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }).annotate({ description: '' }),
                ceph_version: Schema.Struct({
                  'ceph version 16.0.0-3151-gf202994fcf': Schema.Number.check(
                    Schema.isInt(),
                  ).annotate({ description: '' }),
                }).annotate({ description: '' }),
                cpu: Schema.Struct({
                  'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': Schema.Number.check(
                    Schema.isInt(),
                  ).annotate({ description: '' }),
                }).annotate({ description: '' }),
                distro: Schema.Struct({
                  centos: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }).annotate({ description: '' }),
                distro_description: Schema.Struct({
                  'CentOS Linux 8 (Core)': Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                }).annotate({ description: '' }),
                kernel_description: Schema.Struct({
                  '#1 SMP Wed Jul 1 19:53:01 UTC 2020': Schema.Number.check(
                    Schema.isInt(),
                  ).annotate({ description: '' }),
                }).annotate({ description: '' }),
                kernel_version: Schema.Struct({
                  '5.7.7-200.fc32.x86_64': Schema.Number.check(Schema.isInt()).annotate({
                    description: '',
                  }),
                }).annotate({ description: '' }),
                os: Schema.Struct({
                  Linux: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }).annotate({ description: '' }),
                osd_objectstore: Schema.Struct({
                  bluestore: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }).annotate({ description: '' }),
                rotational: Schema.Struct({
                  '1': Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                }).annotate({ description: '' }),
              }).annotate({ description: '' }),
            }).annotate({ description: '' }),
            mon: Schema.Struct({
              count: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              features: Schema.Struct({
                optional: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description: '',
                }),
                persistent: Schema.Array(Schema.String).annotate({ description: '' }),
              }).annotate({ description: '' }),
              ipv4_addr_mons: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              ipv6_addr_mons: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              min_mon_release: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              v1_addr_mons: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              v2_addr_mons: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }).annotate({ description: '' }),
            osd: Schema.Struct({
              cluster_network: Schema.Boolean.annotate({ description: '' }),
              count: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              require_min_compat_client: Schema.String.annotate({ description: '' }),
              require_osd_release: Schema.String.annotate({ description: '' }),
            }).annotate({ description: '' }),
            pools: Schema.Array(
              Schema.Struct({
                cache_mode: Schema.String.annotate({ description: '' }),
                erasure_code_profile: Schema.String.annotate({ description: '' }),
                min_size: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                pg_autoscale_mode: Schema.String.annotate({ description: '' }),
                pg_num: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                pgp_num: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                pool: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                size: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                target_max_bytes: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                target_max_objects: Schema.Number.check(Schema.isInt()).annotate({
                  description: '',
                }),
                type: Schema.String.annotate({ description: '' }),
              }),
            ).annotate({ description: '' }),
            rbd: Schema.Struct({
              mirroring_by_pool: Schema.Array(Schema.Boolean).annotate({ description: '' }),
              num_images_by_pool: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description: '',
              }),
              num_pools: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }).annotate({ description: '' }),
            report_id: Schema.String.annotate({ description: '' }),
            report_timestamp: Schema.String.annotate({ description: '' }),
            report_version: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            rgw: Schema.Struct({
              count: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              frontends: Schema.Array(Schema.String).annotate({ description: '' }),
              zonegroups: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              zones: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }).annotate({ description: '' }),
            services: Schema.Struct({
              rgw: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }).annotate({ description: '' }),
            usage: Schema.Struct({
              pg_num: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              pools: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              total_avail_bytes: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              total_bytes: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
              total_used_bytes: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
            }).annotate({ description: '' }),
          }).annotate({ description: '' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User email address' }),
          enabled: Schema.Boolean.annotate({ description: 'Is the user enabled?' }),
          lastUpdate: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Details last updated',
          }),
          name: Schema.String.annotate({ description: 'User Name' }),
          pwdExpirationDate: Schema.String.annotate({ description: 'Password Expiration date' }),
          pwdUpdateRequired: Schema.Boolean.annotate({
            description: 'Is Password Update Required?',
          }),
          roles: Schema.Array(Schema.String).annotate({ description: 'User Roles' }),
          username: Schema.String.annotate({ description: 'Username of the user' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          name: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          pwdExpirationDate: Schema.optionalKey(Schema.String),
          pwdUpdateRequired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          roles: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserValidatePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          old_password: Schema.optionalKey(Schema.String),
          password: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          email: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          pwdExpirationDate: Schema.optionalKey(Schema.String),
          pwdUpdateRequired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          roles: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUsernameChangePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          new_password: Schema.String,
          old_password: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
