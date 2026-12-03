import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  postAccountDeregisterAccount: t.procedure.output(DeregisterAccountResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountDeregisterOrganizationAdminAccount: t.procedure
    .input(
      z.object({
        adminAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: ' The identifier for the administrator account. ' })
          .exactOptional(),
      }),
    )
    .output(DeregisterOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountStatus: t.procedure.output(GetAccountStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountOrganizationAdminAccount: t.procedure
    .output(GetOrganizationAdminAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterAccount: t.procedure
    .input(
      z.object({
        kmsKey: z
          .string()
          .regex(/^arn:.*:kms:.*|DEFAULT/)
          .min(7)
          .max(2048)
          .meta({ description: ' The KMS key details. ' })
          .exactOptional(),
        delegatedAdminAccount: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: ' The delegated administrator account for Audit Manager. ' })
          .exactOptional(),
      }),
    )
    .output(RegisterAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterOrganizationAdminAccount: t.procedure
    .input(
      z.object({
        adminAccountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: ' The identifier for the delegated administrator account. ' }),
      }),
    )
    .output(RegisterOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
