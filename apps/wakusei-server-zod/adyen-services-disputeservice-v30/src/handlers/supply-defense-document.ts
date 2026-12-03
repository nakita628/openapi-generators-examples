import { os } from '@orpc/server'
import {
  SupplyDefenseDocumentRequestSchema,
  SupplyDefenseDocumentResponseSchema,
} from '../components'

export const postSupplyDefenseDocument = os
  .route({
    method: 'POST',
    path: '/supplyDefenseDocument',
    tags: ['General'],
    summary: 'Supply a defense document',
    description: 'Supplies a specific dispute defense document.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(SupplyDefenseDocumentRequestSchema)
  .output(SupplyDefenseDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
