import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesEmailInfo: t.procedure
    .input(
      z.object({
        email_template_id: z
          .string()
          .meta({ examples: ['{{email_template_id}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesEmailList: t.procedure
    .input(
      z.object({
        modified_after: z
          .string()
          .meta({ examples: ['2020-01-01T01:01:01.000000'] })
          .exactOptional(),
        modified_before: z
          .string()
          .meta({ examples: ['2020-02-01T01:01:01.000000'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
