import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RepositoryInfoSchema } from '../components'

const t = initTRPC.create()

export const RepositoriesRouter = t.router({
  getRepositories: t.procedure.output(v.array(RepositoryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRepositories: t.procedure
    .input(
      v.pipe(
        v.nullable(v.array(RepositoryInfoSchema)),
        v.description('The list of package repositories.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
