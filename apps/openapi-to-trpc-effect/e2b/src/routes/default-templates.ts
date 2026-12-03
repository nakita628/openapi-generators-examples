import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TemplateSchema } from '../components'

const t = initTRPC.create()

export const defaultTemplatesRouter = t.router({
  getDefaultTemplates: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
