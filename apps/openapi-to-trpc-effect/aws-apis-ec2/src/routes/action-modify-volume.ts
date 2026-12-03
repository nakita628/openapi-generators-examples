import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyVolumeRouter = t.router({
  getActionModifyVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          VolumeId: Schema.String,
          Size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          VolumeType: Schema.optionalKey(
            Schema.Literals(['standard', 'io1', 'io2', 'gp2', 'sc1', 'st1', 'gp3']),
          ),
          Iops: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Throughput: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          MultiAttachEnabled: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyVolume'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyVolume'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
