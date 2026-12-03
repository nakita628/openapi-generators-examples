import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeOrganizationConfigurationResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeOrganizationConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoEnable: Schema.Boolean.annotate({
            description:
              'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateOrganizationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrganizationAdminAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adminAccountId: Schema.String.annotate({
            description:
              'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
          }),
          clientToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnableOrganizationAdminAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
