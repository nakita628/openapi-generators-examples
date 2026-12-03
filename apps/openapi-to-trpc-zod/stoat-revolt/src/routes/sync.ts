import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChannelUnreadSchema, OptionsFetchSettingsSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncSettingsFetch: t.procedure
    .input(OptionsFetchSettingsSchema)
    .output(
      z.record(
        z.string(),
        z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .length(2),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncSettingsSet: t.procedure
    .input(
      z.object({
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.' })
          .exactOptional(),
        body: z.record(z.string(), z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncUnreads: t.procedure.output(z.array(ChannelUnreadSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
