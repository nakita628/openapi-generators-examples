import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChannelUnreadSchema, OptionsFetchSettingsSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncSettingsFetch: t.procedure
    .input(OptionsFetchSettingsSchema)
    .output(
      v.record(
        v.string(),
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.length(2),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncSettingsSet: t.procedure
    .input(
      v.object({
        timestamp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
          ),
        ),
        body: v.record(v.string(), v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncUnreads: t.procedure.output(v.array(ChannelUnreadSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
