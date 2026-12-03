import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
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
      z.object({
        ownerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .enum(['id', 'userId'])
          .default('id')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicOwnerSchema),
}
