import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          adminAccountId: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
            v.description(' The identifier for the administrator account. '),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          kmsKey: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:.*:kms:.*|DEFAULT/),
              v.minCodePoints(7),
              v.maxCodePoints(2048),
            ),
            v.description(' The KMS key details. '),
          ),
          delegatedAdminAccount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
            v.description(' The delegated administrator account for Audit Manager. '),
          ),
        }),
      ),
    )
    .output(RegisterAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterOrganizationAdminAccount: t.procedure
    .input(
      v.object({
        adminAccountId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
          v.description(' The identifier for the delegated administrator account. '),
        ),
      }),
    )
    .output(RegisterOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
