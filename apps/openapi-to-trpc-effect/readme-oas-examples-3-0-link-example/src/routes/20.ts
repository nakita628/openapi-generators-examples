import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PullrequestSchema, RepositorySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const _20Router = t.router({
  get20UsersUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlugPullrequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          slug: Schema.String,
          state: Schema.optionalKey(Schema.Literals(['open', 'merged', 'declined'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PullrequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlugPullrequestsPid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, slug: Schema.String, pid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20RepositoriesUsernameSlugPullrequestsPidMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, slug: Schema.String, pid: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
