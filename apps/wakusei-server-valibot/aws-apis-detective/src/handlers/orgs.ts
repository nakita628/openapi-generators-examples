import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConfigurationResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

export const postOrgsDescribeOrganizationConfiguration = os
  .route({
    method: 'POST',
    path: '/orgs/describeOrganizationConfiguration',
    description:
      '<p>Returns information about the configuration for the organization behavior graph. Currently indicates whether to automatically enable new organization accounts as member accounts.</p> <p>Can only be called by the Detective administrator account for the organization. </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsDisableAdminAccount = os
  .route({
    method: 'POST',
    path: '/orgs/disableAdminAccount',
    description:
      '<p>Removes the Detective administrator account in the current Region. Deletes the organization behavior graph.</p> <p>Can only be called by the organization management account.</p> <p>Removing the Detective administrator account does not affect the delegated administrator account for Detective in Organizations.</p> <p>To remove the delegated administrator account in Organizations, use the Organizations API. Removing the delegated administrator account also removes the Detective administrator account in all Regions, except for Regions where the Detective administrator account is the organization management account.</p>',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsEnableAdminAccount = os
  .route({
    method: 'POST',
    path: '/orgs/enableAdminAccount',
    description:
      '<p>Designates the Detective administrator account for the organization in the current Region.</p> <p>If the account does not have Detective enabled, then enables Detective for that account and creates a new behavior graph.</p> <p>Can only be called by the organization management account.</p> <p>If the organization has a delegated administrator account in Organizations, then the Detective administrator account must be either the delegated administrator account or the organization management account.</p> <p>If the organization does not have a delegated administrator account in Organizations, then you can choose any account in the organization. If you choose an account other than the organization management account, Detective calls Organizations to make that account the delegated administrator account for Detective. The organization management account cannot be the delegated administrator account.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsAdminAccountslist = os
  .route({
    method: 'POST',
    path: '/orgs/adminAccountslist',
    description:
      'Returns information about the Detective administrator account for an organization. Can only be called by the organization management account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListOrganizationAdminAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsUpdateOrganizationConfiguration = os
  .route({
    method: 'POST',
    path: '/orgs/updateOrganizationConfiguration',
    description:
      'Updates the configuration for the Organizations integration in the current Region. Can only be called by the Detective administrator account for the organization.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
