import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeRegionSettingsOutputSchema, IsEnabledSchema } from '../components'

export const getAccountSettings = os
  .route({
    method: 'GET',
    path: '/account-settings',
    description:
      "Returns the current service opt-in settings for the Region. If service opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region.",
    successDescription: 'Success',
  })
  .output(DescribeRegionSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountSettings = os
  .route({
    method: 'PUT',
    path: '/account-settings',
    description:
      "Updates the current service opt-in settings for the Region. If service-opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region. Use the <code>DescribeRegionSettings</code> API to determine the resource types that are supported.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceTypeOptInPreference: z
        .record(z.string(), IsEnabledSchema)
        .meta({
          description:
            'Updates the list of services along with the opt-in preferences for the Region.',
        })
        .exactOptional(),
      ResourceTypeManagementPreference: z
        .record(z.string(), IsEnabledSchema)
        .meta({
          description:
            'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
