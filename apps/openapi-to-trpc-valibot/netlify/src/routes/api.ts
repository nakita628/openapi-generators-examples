import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnvVarSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1SitesSiteIdEnv: t.procedure
    .input(
      v.object({
        context_name: v.optional(
          v.picklist(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production']),
        ),
        scope: v.optional(v.picklist(['builds', 'functions', 'runtime', 'post_processing'])),
        site_id: v.string(),
      }),
    )
    .output(v.array(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
