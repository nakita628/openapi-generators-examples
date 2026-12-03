import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SignTemplateSchema, SignTemplatesSchema } from '../components'

const t = initTRPC.create()

export const signTemplatesRouter = t.router({
  getSignTemplates: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(SignTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .output(SignTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
