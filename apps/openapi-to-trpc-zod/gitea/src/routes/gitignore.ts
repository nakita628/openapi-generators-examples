import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GitignoreTemplateInfoSchema } from '../components'

const t = initTRPC.create()

export const gitignoreRouter = t.router({
  getGitignoreTemplates: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGitignoreTemplatesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(GitignoreTemplateInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
