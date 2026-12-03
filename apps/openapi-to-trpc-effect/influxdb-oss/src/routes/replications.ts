import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ReplicationSchema, ReplicationsSchema } from '../components'

const t = initTRPC.create()

export const replicationsRouter = t.router({
  getReplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          remoteID: Schema.optionalKey(Schema.String),
          localBucketID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplicationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          name: Schema.String,
          description: Schema.optionalKey(Schema.String),
          orgID: Schema.String,
          remoteID: Schema.String,
          localBucketID: Schema.String,
          remoteBucketID: Schema.optionalKey(Schema.String),
          remoteBucketName: Schema.optionalKey(Schema.String),
          maxQueueSizeBytes: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(33554430n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(67108860n))),
          dropNonRetryableData: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          maxAgeSeconds: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(604800n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReplicationsReplicationID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReplicationsReplicationID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReplicationsReplicationID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replicationID: Schema.String,
          validate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          remoteID: Schema.optionalKey(Schema.String),
          remoteBucketID: Schema.optionalKey(Schema.String),
          remoteBucketName: Schema.optionalKey(Schema.String),
          maxQueueSizeBytes: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(33554430n),
              ),
          ),
          dropNonRetryableData: Schema.optionalKey(Schema.Boolean),
          maxAgeSeconds: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReplicationsReplicationIDValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
