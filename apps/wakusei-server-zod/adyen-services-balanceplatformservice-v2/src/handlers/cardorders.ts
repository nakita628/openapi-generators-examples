import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PaginatedGetCardOrderItemResponseSchema,
  PaginatedGetCardOrderResponseSchema,
} from '../components'

export const getCardorders = os
  .route({
    method: 'GET',
    path: '/cardorders',
    tags: ['Card orders'],
    summary: 'Get a list of card orders',
    description: 'Returns a paginated list of card orders.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      cardManufacturingProfileId: z.string().exactOptional(),
      status: z.string().exactOptional(),
      txVariantCode: z.string().exactOptional(),
      createdSince: z.iso.datetime({ offset: true }).exactOptional(),
      createdUntil: z.iso.datetime({ offset: true }).exactOptional(),
      lockedSince: z.iso.datetime({ offset: true }).exactOptional(),
      lockedUntil: z.iso.datetime({ offset: true }).exactOptional(),
      serviceCenter: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedGetCardOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardordersIdItems = os
  .route({
    method: 'GET',
    path: '/cardorders/{id}/items',
    tags: ['Card orders'],
    summary: 'Get card order items',
    description: 'Returns the item list of a specific card order.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedGetCardOrderItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
