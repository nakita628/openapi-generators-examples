import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnvVarSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1SitesSiteIdEnv: t.procedure
    .input(
      z.object({
        context_name: z
          .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'])
          .exactOptional(),
        scope: z.enum(['builds', 'functions', 'runtime', 'post_processing']).exactOptional(),
        site_id: z.string(),
      }),
    )
    .output(z.array(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
