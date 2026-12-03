import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adminAccountId: Schema.String.annotate({
            description:
              'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisableOrganizationAdminAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adminAccountId: Schema.String.annotate({
            description:
              'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnableOrganizationAdminAccountResponseSchema))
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
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrganizationAdminAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
