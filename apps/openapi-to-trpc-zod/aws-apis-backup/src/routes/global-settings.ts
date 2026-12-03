import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeGlobalSettingsOutputSchema, GlobalSettingsValueSchema } from '../components'

const t = initTRPC.create()

export const globalSettingsRouter = t.router({
  getGlobalSettings: t.procedure.output(DescribeGlobalSettingsOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGlobalSettings: t.procedure
    .input(
      z.object({
        GlobalSettings: z
          .record(z.string(), GlobalSettingsValueSchema)
          .meta({
            description:
              'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
