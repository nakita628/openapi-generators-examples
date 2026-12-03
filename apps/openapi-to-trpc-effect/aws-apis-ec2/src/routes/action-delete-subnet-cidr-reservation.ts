import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteSubnetCidrReservationRouter = t.router({
  getActionDeleteSubnetCidrReservation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubnetCidrReservationId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteSubnetCidrReservation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSubnetCidrReservation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteSubnetCidrReservation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
