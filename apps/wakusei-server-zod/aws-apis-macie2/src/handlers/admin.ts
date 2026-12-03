import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
