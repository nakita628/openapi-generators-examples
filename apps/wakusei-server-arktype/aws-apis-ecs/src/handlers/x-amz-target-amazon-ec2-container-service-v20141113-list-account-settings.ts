import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  ListAccountSettingsResponseSchema,
  SettingNameSchema,
  StringSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListAccountSettings',
    description: 'Lists the account settings for a specified principal.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'name?': type(SettingNameSchema).and(
        type('unknown').describe(
          'The name of the account setting you want to list the settings for.',
        ),
      ),
      'value?': type(StringSchema).and(
        type('unknown').describe(
          'The value of the account settings to filter results with. You must also specify an account setting name to use this parameter.',
        ),
      ),
      'principalArn?': type(StringSchema).and(
        type('unknown').describe(
          "<p>The ARN of the principal, which can be a user, role, or the root user. If this field is omitted, the account settings are listed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
        ),
      ),
      'effectiveSettings?': type(BooleanSchema).and(
        type('unknown').describe(
          "Determines whether to return the effective settings. If <code>true</code>, the account settings for the root user or the default setting for the <code>principalArn</code> are returned. If <code>false</code>, the account settings for the <code>principalArn</code> are returned if they're set. Otherwise, no account settings are returned.",
        ),
      ),
    }),
  )
  .output(ListAccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
