import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSwitchoverBlueGreenDeploymentRouter = t.router({
  getActionSwitchoverBlueGreenDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BlueGreenDeploymentIdentifier: Schema.String.check(
            Schema.isPattern(/[A-Za-z][0-9A-Za-z-:._]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          SwitchoverTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(30)),
          ),
          Action: Schema.Literal('SwitchoverBlueGreenDeployment'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwitchoverBlueGreenDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SwitchoverBlueGreenDeployment'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
