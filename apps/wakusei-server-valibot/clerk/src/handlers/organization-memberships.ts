import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      order_by: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(OrganizationMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
