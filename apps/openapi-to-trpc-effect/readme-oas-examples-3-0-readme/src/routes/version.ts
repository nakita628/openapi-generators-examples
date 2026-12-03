import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { VersionSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVersion: t.procedure.input(Schema.toStandardSchemaV1(VersionSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVersionVersionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.String,
          version: Schema.String.annotate({ description: 'Semantic Version' }),
          codename: Schema.optionalKey(
            Schema.String.annotate({ description: 'Dubbed name of version.' }),
          ),
          from: Schema.String.annotate({
            description: 'Semantic Version to use as the base fork.',
          }),
          is_stable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Should this be the **main** version?' }),
          ),
          is_beta: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          is_hidden: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Should this be publically accessible?' }),
          ),
          is_deprecated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Should this be deprecated? Only allowed in PUT operations.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionVersionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
