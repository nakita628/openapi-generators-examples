import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConfigurationResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  postOrgsDescribeOrganizationConfiguration: t.procedure
    .input(
      v.object({
        GraphArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
          ),
          v.description('The ARN of the organization behavior graph.'),
        ),
      }),
    )
    .output(DescribeOrganizationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsDisableAdminAccount: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgsEnableAdminAccount: t.procedure
    .input(
      v.object({
        AccountId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
          v.description(
            'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsAdminAccountslist: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListOrganizationAdminAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsUpdateOrganizationConfiguration: t.procedure
    .input(
      v.object({
        GraphArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
          ),
          v.description('The ARN of the organization behavior graph.'),
        ),
        AutoEnable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
