import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConfigurationResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  postOrgsDescribeOrganizationConfiguration: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the organization behavior graph.' }),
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
      z.object({
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12)
          .meta({
            description:
              'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsAdminAccountslist: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListOrganizationAdminAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsUpdateOrganizationConfiguration: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the organization behavior graph.' }),
        AutoEnable: z
          .boolean()
          .meta({
            description:
              'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
