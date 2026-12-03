import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CategorySchema } from '../components'

const t = initTRPC.create()

export const categoryInfoJsonRouter = t.router({
  getCategoryInfoJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        params: z.string().default('id,parent_id,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: CategorySchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
