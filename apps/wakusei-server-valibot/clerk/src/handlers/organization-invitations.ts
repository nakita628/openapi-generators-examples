import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrganizationInvitationsWithPublicOrganizationDataSchema } from '../components'

export const getOrganizationInvitations = os
  .route({
    method: 'GET',
    path: '/organization_invitations',
    tags: ['Organization Invitations'],
    summary: 'Get a list of organization invitations for the current instance',
    description:
      "This request returns the list of organization invitations for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nYou can change the order by providing the 'order' query parameter, that accepts multiple values.\nYou can filter by the invited user email address providing the `query` query parameter.\nThe organization invitations are ordered by descending creation date by default.",
    successDescription: 'A list of organization invitations with public organization data',
  })
  .input(
    v.object({
      order_by: v.optional(v.optional(v.string(), '-created_at')),
      status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
      query: v.optional(v.string()),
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
  .output(OrganizationInvitationsWithPublicOrganizationDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
