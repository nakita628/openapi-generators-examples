import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginatedGetCardOrderItemResponseSchema,
  PaginatedGetCardOrderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const cardordersRouter = t.router({
  getCardorders: t.procedure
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
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedGetCardOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardordersIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedGetCardOrderItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
