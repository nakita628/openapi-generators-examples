import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GitignoreTemplateInfoSchema } from '../components'

const t = initTRPC.create()

export const gitignoreRouter = t.router({
  getGitignoreTemplates: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitignoreTemplatesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(GitignoreTemplateInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
