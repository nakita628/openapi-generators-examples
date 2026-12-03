import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRegionSettingsOutputSchema, IsEnabledSchema } from '../components'

const t = initTRPC.create()

export const accountSettingsRouter = t.router({
  getAccountSettings: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeRegionSettingsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceTypeOptInPreference: Schema.optionalKey(
            Schema.Record(Schema.String, IsEnabledSchema).annotate({
              description:
                'Updates the list of services along with the opt-in preferences for the Region.',
            }),
          ),
          ResourceTypeManagementPreference: Schema.optionalKey(
            Schema.Record(Schema.String, IsEnabledSchema).annotate({
              description:
                'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
