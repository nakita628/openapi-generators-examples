import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListOrganizationServiceAccessStatusResponseSchema,
  StartOrganizationServiceAccessUpdateResponseSchema,
} from '../components'

export const getOrganizationsServiceAccess = os
  .route({
    method: 'GET',
    path: '/organizations/service-access',
    description:
      'Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
    }),
  )
  .output(ListOrganizationServiceAccessStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsServiceAccess = os
  .route({
    method: 'POST',
    path: '/organizations/service-access',
    description:
      'Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z
        .string()
        .min(0)
        .max(50)
        .meta({
          description:
            'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
        }),
    }),
  )
  .output(StartOrganizationServiceAccessUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
