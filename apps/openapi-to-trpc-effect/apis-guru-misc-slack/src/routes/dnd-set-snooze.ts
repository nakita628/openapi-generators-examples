import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndSetSnoozeRouter = t.router({
  postDndSetSnooze: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            ok: DefsOkTrueSchema,
            snooze_enabled: Schema.Boolean,
            snooze_endtime: Schema.Number.check(Schema.isInt()),
            snooze_remaining: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['ok', 'snooze_enabled', 'snooze_endtime', 'snooze_remaining'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response from dnd.setSnooze method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
