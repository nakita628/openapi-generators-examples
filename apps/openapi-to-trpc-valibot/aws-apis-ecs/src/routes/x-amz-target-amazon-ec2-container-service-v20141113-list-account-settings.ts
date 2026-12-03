import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          name: v.intersect([
            SettingNameSchema,
            v.pipe(
              v.any(),
              v.description('The name of the account setting you want to list the settings for.'),
            ),
          ]),
          value: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The value of the account settings to filter results with. You must also specify an account setting name to use this parameter.',
              ),
            ),
          ]),
          principalArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The ARN of the principal, which can be a user, role, or the root user. If this field is omitted, the account settings are listed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
              ),
            ),
          ]),
          effectiveSettings: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                "Determines whether to return the effective settings. If <code>true</code>, the account settings for the root user or the default setting for the <code>principalArn</code> are returned. If <code>false</code>, the account settings for the <code>principalArn</code> are returned if they're set. Otherwise, no account settings are returned.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListAccountSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
