import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminDisable: t.procedure
    .input(
      v.object({
        adminAccountId: v.pipe(
          v.string(),
          v.description(
            'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
          ),
        ),
      }),
    )
    .output(DisableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminEnable: t.procedure
    .input(
      v.object({
        adminAccountId: v.pipe(
          v.string(),
          v.description(
            'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
          ),
        ),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListOrganizationAdminAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
