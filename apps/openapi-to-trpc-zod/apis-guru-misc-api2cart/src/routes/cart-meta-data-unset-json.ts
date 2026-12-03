import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartMetaDataUnsetJsonRouter = t.router({
  deleteCartMetaDataUnsetJson: t.procedure
    .input(
      z.object({
        entity_id: z.string(),
        entity: z.string().default('product').exactOptional(),
        store_id: z.string().exactOptional(),
        key: z.string(),
        id: z.string(),
      }),
    )
    .output(
      z.object({
        result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
