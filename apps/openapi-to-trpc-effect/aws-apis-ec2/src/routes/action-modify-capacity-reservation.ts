import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyCapacityReservationRouter = t.router({
  getActionModifyCapacityReservation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CapacityReservationId: Schema.String,
          InstanceCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          EndDateType: Schema.optionalKey(Schema.Literals(['unlimited', 'limited'])),
          Accept: Schema.optionalKey(Schema.Boolean),
          DryRun: Schema.optionalKey(Schema.Boolean),
          AdditionalInfo: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyCapacityReservation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCapacityReservation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyCapacityReservation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
