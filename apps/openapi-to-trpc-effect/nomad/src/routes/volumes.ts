import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CSISnapshotCreateResponseSchema,
  CSISnapshotListResponseSchema,
  CSISnapshotSchema,
  CSIVolumeListExternalResponseSchema,
  CSIVolumeListStubSchema,
  CSIVolumeSchema,
} from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          node_id: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CSIVolumeListStubSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
          Volumes: Schema.optionalKey(Schema.Array(CSIVolumeSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesExternal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CSIVolumeListExternalResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CSISnapshotListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumesSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
          Snapshots: Schema.optionalKey(Schema.Array(CSISnapshotSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CSISnapshotCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
          snapshot_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
