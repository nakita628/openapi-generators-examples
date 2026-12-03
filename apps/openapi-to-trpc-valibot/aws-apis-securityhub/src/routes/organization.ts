import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConfigurationResponseSchema,
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganizationConfiguration: t.procedure
    .output(DescribeOrganizationConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationConfiguration: t.procedure
    .input(
      v.object({
        AutoEnable: v.pipe(
          v.boolean(),
          v.description(
            '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>By default, this is <code>false</code>, and new accounts are not added automatically.</p> <p>To automatically enable Security Hub for new accounts, set this to <code>true</code>.</p>',
          ),
        ),
        AutoEnableStandards: v.optional(
          v.pipe(
            v.picklist(['NONE', 'DEFAULT']),
            v.description(
              '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>By default, this parameter is equal to <code>DEFAULT</code>, and new member accounts are automatically enabled with default Security Hub standards.</p> <p>To opt out of enabling default standards for new member accounts, set this parameter equal to <code>NONE</code>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateOrganizationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationAdminDisable: t.procedure
    .input(
      v.object({
        AdminAccountId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'The Amazon Web Services account identifier of the Security Hub administrator account.',
          ),
        ),
      }),
    )
    .output(DisableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationAdminEnable: t.procedure
    .input(
      v.object({
        AdminAccountId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'The Amazon Web Services account identifier of the account to designate as the Security Hub administrator account.',
          ),
        ),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationAdmin: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListOrganizationAdminAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
