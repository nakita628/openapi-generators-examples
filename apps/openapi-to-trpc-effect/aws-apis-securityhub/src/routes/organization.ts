import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .output(Schema.toStandardSchemaV1(DescribeOrganizationConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AutoEnable: Schema.Boolean.annotate({
            description:
              '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>By default, this is <code>false</code>, and new accounts are not added automatically.</p> <p>To automatically enable Security Hub for new accounts, set this to <code>true</code>.</p>',
          }),
          AutoEnableStandards: Schema.optionalKey(
            Schema.Literals(['NONE', 'DEFAULT']).annotate({
              description:
                '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>By default, this parameter is equal to <code>DEFAULT</code>, and new member accounts are automatically enabled with default Security Hub standards.</p> <p>To opt out of enabling default standards for new member accounts, set this parameter equal to <code>NONE</code>.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateOrganizationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationAdminDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AdminAccountId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description:
              'The Amazon Web Services account identifier of the Security Hub administrator account.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisableOrganizationAdminAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationAdminEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AdminAccountId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description:
              'The Amazon Web Services account identifier of the account to designate as the Security Hub administrator account.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnableOrganizationAdminAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrganizationAdminAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
