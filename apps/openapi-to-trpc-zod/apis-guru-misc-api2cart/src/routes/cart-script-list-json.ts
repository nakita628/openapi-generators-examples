import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCartScriptListSchema } from '../components'

const t = initTRPC.create()

export const cartScriptListJsonRouter = t.router({
  getCartScriptListJson: t.procedure
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        script_ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        params: z.string().default('id,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartScriptListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
