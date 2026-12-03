import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCartMetaDataListSchema } from '../components'

const t = initTRPC.create()

export const cartMetaDataListJsonRouter = t.router({
  getCartMetaDataListJson: t.procedure
    .input(
      z.object({
        entity_id: z.string(),
        entity: z.string().default('product').exactOptional(),
        store_id: z.string().exactOptional(),
        key: z.string().exactOptional(),
        count: z.int().default(10).exactOptional(),
        page_cursor: z.string().exactOptional(),
        params: z.string().default('key,value').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartMetaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
