import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeGlobalSettingsOutputSchema, GlobalSettingsValueSchema } from '../components'

const t = initTRPC.create()

export const globalSettingsRouter = t.router({
  getGlobalSettings: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeGlobalSettingsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGlobalSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalSettings: Schema.optionalKey(
            Schema.Record(Schema.String, GlobalSettingsValueSchema).annotate({
              description:
                'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
