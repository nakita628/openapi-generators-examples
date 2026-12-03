import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const scriptsURouter = t.router({
  getScriptsUTokenedRawWorkspaceTokenPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, token: Schema.String, path: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
