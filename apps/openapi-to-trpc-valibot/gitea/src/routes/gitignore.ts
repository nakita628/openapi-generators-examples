import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GitignoreTemplateInfoSchema } from '../components'

const t = initTRPC.create()

export const gitignoreRouter = t.router({
  getGitignoreTemplates: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGitignoreTemplatesName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(GitignoreTemplateInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
