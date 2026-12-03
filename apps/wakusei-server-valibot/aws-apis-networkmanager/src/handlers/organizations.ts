import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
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
    v.object({
      Action: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description(
          'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
        ),
      ),
    }),
  )
  .output(StartOrganizationServiceAccessUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
