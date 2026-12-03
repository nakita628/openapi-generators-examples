import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteFleetsRouter = t.router({
  getActionDeleteFleets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          FleetId: Schema.Array(FleetIdSchema),
          TerminateInstances: Schema.Boolean,
          Action: Schema.Literal('DeleteFleets'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFleets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteFleets'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
