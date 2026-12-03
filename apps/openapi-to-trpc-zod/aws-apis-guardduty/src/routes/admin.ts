import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminDisable: t.procedure
    .input(
      z.object({
        adminAccountId: z
          .string()
          .meta({
            description:
              'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
          }),
      }),
    )
    .output(DisableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminEnable: t.procedure
    .input(
      z.object({
        adminAccountId: z
          .string()
          .meta({
            description:
              'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
          }),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListOrganizationAdminAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
