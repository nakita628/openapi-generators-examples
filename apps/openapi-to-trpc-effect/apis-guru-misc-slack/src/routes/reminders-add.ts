import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersAddRouter = t.router({
  postRemindersAdd: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['ok', 'reminder'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from reminders.add method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
