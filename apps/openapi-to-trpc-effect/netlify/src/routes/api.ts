import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnvVarSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1SitesSiteIdEnv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_name: Schema.optionalKey(
            Schema.Literals([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
            ]),
          ),
          scope: Schema.optionalKey(
            Schema.Literals(['builds', 'functions', 'runtime', 'post_processing']),
          ),
          site_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
