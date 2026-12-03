import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RepositoryInfoSchema } from '../components'

const t = initTRPC.create()

export const RepositoriesRouter = t.router({
  getRepositories: t.procedure.output(z.array(RepositoryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRepositories: t.procedure
    .input(
      z
        .array(RepositoryInfoSchema)
        .nullable()
        .meta({ description: 'The list of package repositories.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
