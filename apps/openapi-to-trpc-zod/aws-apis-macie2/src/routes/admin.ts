import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConfigurationResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminConfiguration: t.procedure
    .output(DescribeOrganizationConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminConfiguration: t.procedure
    .input(
      z.object({
        autoEnable: z
          .boolean()
          .meta({
            description:
              'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
          }),
      }),
    )
    .output(UpdateOrganizationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(25).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListOrganizationAdminAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdmin: t.procedure
    .input(
      z.object({
        adminAccountId: z
          .string()
          .meta({
            description:
              'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
          }),
        clientToken: z
          .string()
          .meta({
            description:
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
