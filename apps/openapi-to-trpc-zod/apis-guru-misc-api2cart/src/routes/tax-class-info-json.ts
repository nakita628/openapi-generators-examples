import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaxClassSchema } from '../components'

const t = initTRPC.create()

export const taxClassInfoJsonRouter = t.router({
  getTaxClassInfoJson: t.procedure
    .input(
      z.object({
        tax_class_id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('tax_class_id,name,avail').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: TaxClassSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
