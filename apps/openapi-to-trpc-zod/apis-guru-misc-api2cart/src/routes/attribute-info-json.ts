import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StoreAttributeSchema } from '../components'

const t = initTRPC.create()

export const attributeInfoJsonRouter = t.router({
  getAttributeInfoJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: StoreAttributeSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
