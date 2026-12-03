import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartMetaDataSetJsonRouter = t.router({
  postCartMetaDataSetJson: t.procedure
    .input(
      z.object({
        entity_id: z.string(),
        entity: z.string().default('product').exactOptional(),
        store_id: z.string().exactOptional(),
        key: z.string(),
        value: z.string(),
        namespace: z.string(),
      }),
    )
    .output(
      z.object({
        result: z.object({ id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
