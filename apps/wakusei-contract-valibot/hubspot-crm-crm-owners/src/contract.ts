import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { CollectionResponsePublicOwnerForwardPagingSchema, PublicOwnerSchema } from './components'

export const contract = {
  getCrmOwners202609: oc
    .route({
      method: 'GET',
      path: '/crm/owners/2026-09',
      tags: ['Basic'],
      summary: 'List owners',
      description:
        "Retrieve a paginated list of owners from your HubSpot account. This endpoint allows filtering by email and supports pagination through the 'after' parameter. You can also specify the maximum number of results per page and choose to include archived owners in the response.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ examples: [null], default: 100 }),
          ),
        ),
      }),
    )
    .output(CollectionResponsePublicOwnerForwardPagingSchema),
  getCrmOwners202609OwnerId: oc
    .route({
      method: 'GET',
      path: '/crm/owners/2026-09/{ownerId}',
      tags: ['Basic'],
      summary: 'Retrieve a specific owner by ID',
      description: "Retrieve details of a specific owner using either their 'id' or 'userId'.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        ownerId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        idProperty: v.optional(
          v.pipe(v.optional(v.picklist(['id', 'userId']), 'id'), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(PublicOwnerSchema),
}
