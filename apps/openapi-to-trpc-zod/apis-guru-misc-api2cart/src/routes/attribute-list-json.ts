import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseAttributeListSchema } from '../components'

const t = initTRPC.create()

export const attributeListJsonRouter = t.router({
  getAttributeListJson: t.procedure
    .input(
      z.object({
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        type: z.string().exactOptional(),
        attribute_ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('id,name,code,type').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
        visible: z.boolean().exactOptional(),
        required: z.boolean().exactOptional(),
        system: z.boolean().exactOptional(),
      }),
    )
    .output(ModelResponseAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
