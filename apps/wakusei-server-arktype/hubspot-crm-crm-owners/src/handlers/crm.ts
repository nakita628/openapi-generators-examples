import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionResponsePublicOwnerForwardPagingSchema, PublicOwnerSchema } from '../components'

export const getCrmOwners202609 = os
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
    type({
      'after?': type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'email?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(CollectionResponsePublicOwnerForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmOwners202609OwnerId = os
  .route({
    method: 'GET',
    path: '/crm/owners/2026-09/{ownerId}',
    tags: ['Basic'],
    summary: 'Retrieve a specific owner by ID',
    description: "Retrieve details of a specific owner using either their 'id' or 'userId'.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      ownerId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idProperty?': type("'id' | 'userId'"),
    }),
  )
  .output(PublicOwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
