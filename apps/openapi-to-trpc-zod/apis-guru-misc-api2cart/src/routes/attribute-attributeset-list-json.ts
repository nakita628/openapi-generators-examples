import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StoreAttributeGroupSchema } from '../components'

const t = initTRPC.create()

export const attributeAttributesetListJsonRouter = t.router({
  getAttributeAttributesetListJson: t.procedure
    .input(
      z.object({
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z.string().default('id,name').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.array(StoreAttributeGroupSchema).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
