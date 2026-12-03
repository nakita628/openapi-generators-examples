import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConfigurationResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../components'

export const getAdminConfiguration = os
  .route({
    method: 'GET',
    path: '/admin/configuration',
    description:
      'Retrieves the Amazon Macie configuration settings for an organization in Organizations.',
    successDescription: 'Success',
  })
  .output(DescribeOrganizationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminConfiguration = os
  .route({
    method: 'PATCH',
    path: '/admin/configuration',
    description:
      'Updates the Amazon Macie configuration settings for an organization in Organizations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      autoEnable: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
        ),
      ),
    }),
  )
  .output(UpdateOrganizationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdmin = os
  .route({
    method: 'GET',
    path: '/admin',
    description:
      'Retrieves information about the delegated Amazon Macie administrator account for an organization in Organizations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(ListOrganizationAdminAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdmin = os
  .route({
    method: 'POST',
    path: '/admin',
    description:
      'Designates an account as the delegated Amazon Macie administrator account for an organization in Organizations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      adminAccountId: v.pipe(
        v.string(),
        v.description(
          'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
      ),
    }),
  )
  .output(EnableOrganizationAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
