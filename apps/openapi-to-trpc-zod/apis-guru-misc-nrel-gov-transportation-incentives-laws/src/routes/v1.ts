import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CategoryListOutputFormat: t.procedure
    .input(
      z.object({
        output_format: z.enum(['json', 'xml']).default('json'),
        api_key: z.string().default('DEMO_KEY'),
        type: z.enum(['tech', 'user', 'regulation', 'incentive']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PocsOutputFormat: t.procedure
    .input(
      z.object({
        output_format: z.enum(['json', 'xml']).default('json'),
        api_key: z.string().default('DEMO_KEY'),
        jurisdiction: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdOutputFormat: t.procedure
    .input(
      z.object({
        output_format: z.enum(['json', 'xml']).default('json'),
        api_key: z.string().default('DEMO_KEY'),
        id: z.int(),
        poc: z.boolean().default(false).exactOptional(),
        expired: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
