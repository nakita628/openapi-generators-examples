import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

export const postAdminDisable = os
  .route({
    method: 'POST',
    path: '/admin/disable',
    description:
      'Disables an Amazon Web Services account within the Organization as the GuardDuty delegated administrator.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminEnable = os
  .route({
    method: 'POST',
    path: '/admin/enable',
    description:
      'Enables an Amazon Web Services account within the organization as the GuardDuty delegated administrator.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdmin = os
  .route({
    method: 'GET',
    path: '/admin',
    description: 'Lists the accounts configured as GuardDuty delegated administrators.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      nextToken: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListOrganizationAdminAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
