import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RepositoryInfoSchema } from '../components'

const t = initTRPC.create()

export const RepositoriesRouter = t.router({
  getRepositories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RepositoryInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.NullOr(Schema.Array(RepositoryInfoSchema)).annotate({
          description: 'The list of package repositories.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
