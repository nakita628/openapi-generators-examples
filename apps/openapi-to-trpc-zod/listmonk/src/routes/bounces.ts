import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BounceSchema } from '../components'

const t = initTRPC.create()

export const bouncesRouter = t.router({
  getBounces: t.procedure
    .input(
      z.object({
        campaign_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z
          .xor([
            z.int().meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        source: z.string().exactOptional(),
        order_by: z.enum(['email', 'campaign_name', 'source', 'created_at']).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            results: z.array(BounceSchema).exactOptional(),
            query: z.string().exactOptional(),
            total: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            page: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBounces: t.procedure
    .input(z.object({ all: z.boolean().exactOptional(), id: z.string().exactOptional() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBouncesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: BounceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBouncesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
