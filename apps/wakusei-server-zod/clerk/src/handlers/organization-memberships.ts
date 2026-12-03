import { os } from '@orpc/server'
import * as z from 'zod'
import { OrganizationMembershipsSchema } from '../components'

export const getOrganizationMemberships = os
  .route({
    method: 'GET',
    path: '/organization_memberships',
    tags: ['Organization Memberships'],
    summary: 'Get a list of all organization memberships within an instance.',
    description: 'Retrieves all organization user memberships for the given instance.',
    successDescription: 'A list of organization memberships',
  })
  .input(
    z.object({
      order_by: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(OrganizationMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
