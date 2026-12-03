import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyAvailabilityZoneGroupRouter = t.router({
  getActionModifyAvailabilityZoneGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupName: Schema.String,
          OptInStatus: Schema.Literals(['opted-in', 'not-opted-in']),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyAvailabilityZoneGroup'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAvailabilityZoneGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyAvailabilityZoneGroup'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
