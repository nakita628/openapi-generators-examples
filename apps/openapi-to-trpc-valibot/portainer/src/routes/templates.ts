import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TemplatesFileResponseSchema, TemplatesListResponseSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure.output(TemplatesListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTemplatesIdFile: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(TemplatesFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesHelm: t.procedure
    .input(
      v.object({
        repo: v.string(),
        chart: v.optional(v.string()),
        useCache: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesHelmCommand: t.procedure
    .input(
      v.object({
        repo: v.optional(v.string()),
        chart: v.string(),
        version: v.optional(v.string()),
        command: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
