import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SchedulesSchema } from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.Literals([
              'monday',
              'tuesday',
              'wednesday',
              'thursday',
              'friday',
              'saturday',
              'sunday',
              'unknown',
              'other',
            ]),
          ),
          kids: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          sfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          unapproved: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
