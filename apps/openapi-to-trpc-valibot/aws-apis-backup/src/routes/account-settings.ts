import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeRegionSettingsOutputSchema, IsEnabledSchema } from '../components'

const t = initTRPC.create()

export const accountSettingsRouter = t.router({
  getAccountSettings: t.procedure.output(DescribeRegionSettingsOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountSettings: t.procedure
    .input(
      v.partial(
        v.object({
          ResourceTypeOptInPreference: v.pipe(
            v.record(v.string(), IsEnabledSchema),
            v.description(
              'Updates the list of services along with the opt-in preferences for the Region.',
            ),
          ),
          ResourceTypeManagementPreference: v.pipe(
            v.record(v.string(), IsEnabledSchema),
            v.description(
              'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
