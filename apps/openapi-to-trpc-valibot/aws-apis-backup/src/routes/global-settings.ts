import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeGlobalSettingsOutputSchema, GlobalSettingsValueSchema } from '../components'

const t = initTRPC.create()

export const globalSettingsRouter = t.router({
  getGlobalSettings: t.procedure.output(DescribeGlobalSettingsOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGlobalSettings: t.procedure
    .input(
      v.partial(
        v.object({
          GlobalSettings: v.pipe(
            v.record(v.string(), GlobalSettingsValueSchema),
            v.description(
              'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
