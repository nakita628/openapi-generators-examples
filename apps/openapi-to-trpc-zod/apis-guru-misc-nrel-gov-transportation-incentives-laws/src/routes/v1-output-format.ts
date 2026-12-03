import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1OutputFormatRouter = t.router({
  getV1OutputFormat: t.procedure
    .input(
      z.object({
        output_format: z.enum(['json', 'xml', 'csv']).default('json'),
        api_key: z.string().default('DEMO_KEY'),
        limit: z.int().default(10).exactOptional(),
        jurisdiction: z.string().exactOptional(),
        technology: z.string().exactOptional(),
        incentive_type: z.string().exactOptional(),
        regulation_type: z.string().exactOptional(),
        user_type: z.string().exactOptional(),
        poc: z.boolean().default(false).exactOptional(),
        recent: z.boolean().default(false).exactOptional(),
        expired: z.boolean().default(false).exactOptional(),
        law_type: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
