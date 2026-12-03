import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      entityType: ScaEntityTypeSchema,
      entityId: z.string().min(1).max(100),
      pageSize: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(10),
      ),
      pageNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
