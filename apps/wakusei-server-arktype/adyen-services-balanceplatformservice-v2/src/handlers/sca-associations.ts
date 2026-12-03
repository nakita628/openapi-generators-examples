import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApproveAssociationRequestSchema,
  ApproveAssociationResponseSchema,
  ListAssociationsResponseSchema,
  RemoveAssociationRequestSchema,
  ScaEntityTypeSchema,
} from '../components'

export const getScaAssociations = os
  .route({
    method: 'GET',
    path: '/scaAssociations',
    tags: ['SCA association management'],
    summary: 'Get a list of devices associated with an entity',
    description: 'Returns a paginated list of the SCA devices associated with a specific entity.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    type({
      entityType: ScaEntityTypeSchema,
      entityId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      pageSize: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
        ),
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ListAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScaAssociations = os
  .route({
    method: 'DELETE',
    path: '/scaAssociations',
    tags: ['SCA association management'],
    summary: 'Delete association to devices',
    description: 'Deletes one or more SCA associations for a device.',
    successStatus: 204,
    successDescription: 'No Content - Successful association deletion.',
  })
  .input(RemoveAssociationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScaAssociations = os
  .route({
    method: 'PATCH',
    path: '/scaAssociations',
    tags: ['SCA association management'],
    summary: 'Approve a pending approval association',
    description: 'Approves a previously created association that is in a pending state.',
    successDescription: 'OK - Successful approval',
  })
  .input(ApproveAssociationRequestSchema)
  .output(ApproveAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
