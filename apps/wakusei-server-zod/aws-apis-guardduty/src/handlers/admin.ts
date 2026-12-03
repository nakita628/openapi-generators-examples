import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdmin = os
  .route({
    method: 'GET',
    path: '/admin',
    description: 'Lists the accounts configured as GuardDuty delegated administrators.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListOrganizationAdminAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
