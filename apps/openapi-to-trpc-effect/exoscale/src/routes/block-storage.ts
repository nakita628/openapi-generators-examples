import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  BlockStorageSnapshotRefSchema,
  BlockStorageVolumeSchema,
  InstanceRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const blockStorageRouter = t.router({
  putBlockStorageIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          instance: InstanceRefSchema.annotate({
            description:
              'Instance to attach to, this can only be done if the volume is not currently attached',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockStorageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(BlockStorageVolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageId: t.procedure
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
            ).annotate({ description: 'Volume name' }),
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
  deleteBlockStorageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlockStorageIdCreateSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Snapshot name' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageIdResizeVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanBigInt(0n),
            )
            .annotate({ description: 'Volume size in GiB' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockStorageVolumeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageIdDetach: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockStorage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'instance-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'block-storage-volumes': Schema.optionalKey(Schema.Array(BlockStorageVolumeSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlockStorage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Volume name' }),
          ),
          size: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
              }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
          'block-storage-snapshot': Schema.optionalKey(
            BlockStorageSnapshotRefSchema.annotate({ description: 'Block storage snapshot' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
