import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  ListAccountSettingsResponseSchema,
  SettingNameSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettingsRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
