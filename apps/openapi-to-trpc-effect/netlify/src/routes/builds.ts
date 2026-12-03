import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BuildSchema } from '../components'

const t = initTRPC.create()

export const buildsRouter = t.router({
  getBuildsBuildId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BuildSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildsBuildIdLog: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildsBuildIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_id: Schema.String,
          buildbot_version: Schema.optionalKey(Schema.String),
          build_version: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
