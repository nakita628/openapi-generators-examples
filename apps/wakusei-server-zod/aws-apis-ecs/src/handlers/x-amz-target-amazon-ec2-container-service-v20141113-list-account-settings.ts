import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      name: z
        .intersection(
          SettingNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the account setting you want to list the settings for.',
            }),
        )
        .exactOptional(),
      value: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The value of the account settings to filter results with. You must also specify an account setting name to use this parameter.',
            }),
        )
        .exactOptional(),
      principalArn: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                "<p>The ARN of the principal, which can be a user, role, or the root user. If this field is omitted, the account settings are listed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
            }),
        )
        .exactOptional(),
      effectiveSettings: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                "Determines whether to return the effective settings. If <code>true</code>, the account settings for the root user or the default setting for the <code>principalArn</code> are returned. If <code>false</code>, the account settings for the <code>principalArn</code> are returned if they're set. Otherwise, no account settings are returned.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
