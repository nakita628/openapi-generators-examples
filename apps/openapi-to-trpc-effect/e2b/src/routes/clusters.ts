import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { RigErrorSchema, RigInstanceSchema, RigSchema } from '../components'

const t = initTRPC.create()

export const clustersRouter = t.router({
  getClustersClusterIDRigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RigSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIDRigsRigIDCapacity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterID: Schema.String.check(Schema.isUUID()),
          rigID: Schema.String,
          desired: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate(
            { description: 'Absolute desired number of instances in the rig' },
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIDRigsInstancesInstanceID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterID: Schema.String.check(Schema.isUUID()),
          instanceID: Schema.String,
          decrementDesired: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIDRigsRigIDInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()), rigID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RigInstanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIDRigsRigIDErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterID: Schema.String.check(Schema.isUUID()),
          rigID: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RigErrorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
