import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AlarmNameSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableAlarmActionsRouter = t.router({
  getActionEnableAlarmActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AlarmNames: Schema.Array(AlarmNameSchema).check(Schema.isMaxLength(100)),
          Action: Schema.Literal('EnableAlarmActions'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAlarmActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('EnableAlarmActions'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
