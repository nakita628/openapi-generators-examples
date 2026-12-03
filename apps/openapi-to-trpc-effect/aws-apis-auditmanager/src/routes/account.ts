import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterAccountResponseSchema,
  DeregisterOrganizationAdminAccountResponseSchema,
  GetAccountStatusResponseSchema,
  GetOrganizationAdminAccountResponseSchema,
  RegisterAccountResponseSchema,
  RegisterOrganizationAdminAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccountDeregisterAccount: t.procedure
    .output(Schema.toStandardSchemaV1(DeregisterAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDeregisterOrganizationAdminAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adminAccountId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9]{12}$/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ).annotate({ description: ' The identifier for the administrator account. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeregisterOrganizationAdminAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountStatus: t.procedure
    .output(Schema.toStandardSchemaV1(GetAccountStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountOrganizationAdminAccount: t.procedure
    .output(Schema.toStandardSchemaV1(GetOrganizationAdminAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kmsKey: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^arn:.*:kms:.*|DEFAULT/),
              Schema.makeFilter((input) => [...input].length >= 7, {
                expected: 'a string of at least 7 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: ' The KMS key details. ' }),
          ),
          delegatedAdminAccount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9]{12}$/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ).annotate({ description: ' The delegated administrator account for Audit Manager. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterOrganizationAdminAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adminAccountId: Schema.String.check(
            Schema.isPattern(/^[0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ).annotate({ description: ' The identifier for the delegated administrator account. ' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterOrganizationAdminAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
