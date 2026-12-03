import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TemplatesFileResponseSchema, TemplatesListResponseSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure.output(TemplatesListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTemplatesIdFile: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TemplatesFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesHelm: t.procedure
    .input(
      z.object({
        repo: z.string(),
        chart: z.string().exactOptional(),
        useCache: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesHelmCommand: t.procedure
    .input(
      z.object({
        repo: z.string().exactOptional(),
        chart: z.string(),
        version: z.string().exactOptional(),
        command: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
