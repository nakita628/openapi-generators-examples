import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndEndSnoozeRouter = t.router({
  postDndEndSnooze: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            dnd_enabled: Schema.Boolean,
            next_dnd_end_ts: Schema.Number.check(Schema.isInt()),
            next_dnd_start_ts: Schema.Number.check(Schema.isInt()),
            ok: DefsOkTrueSchema,
            snooze_enabled: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'dnd_enabled',
                  'next_dnd_end_ts',
                  'next_dnd_start_ts',
                  'ok',
                  'snooze_enabled',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response from dnd.endSnooze method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
