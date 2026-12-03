import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      entityType: ScaEntityTypeSchema,
      entityId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(10),
      ),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
