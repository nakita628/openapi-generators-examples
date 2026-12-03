import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BlockStorageSnapshotSchema, LabelsSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const blockStorageSnapshotRouter = t.router({
  getBlockStorageSnapshotId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(BlockStorageSnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Snapshot name' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlockStorageSnapshotId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockStorageSnapshot: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'block-storage-snapshots': Schema.optionalKey(Schema.Array(BlockStorageSnapshotSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
