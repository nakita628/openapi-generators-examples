import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeGlobalSettingsOutputSchema, GlobalSettingsValueSchema } from '../components'

export const getGlobalSettings = os
  .route({
    method: 'GET',
    path: '/global-settings',
    description:
      'Describes whether the Amazon Web Services account is opted in to cross-account backup. Returns an error if the account is not a member of an Organizations organization. Example: <code>describe-global-settings --region us-west-2</code> ',
    successDescription: 'Success',
  })
  .output(DescribeGlobalSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGlobalSettings = os
  .route({
    method: 'PUT',
    path: '/global-settings',
    description:
      'Updates whether the Amazon Web Services account is opted in to cross-account backup. Returns an error if the account is not an Organizations management account. Use the <code>DescribeGlobalSettings</code> API to determine the current settings.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
