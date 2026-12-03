import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionAliasSchema, CollectionAliasesResponseSchema } from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure.output(CollectionAliasesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAliasesAliasName: t.procedure
    .input(v.object({ aliasName: v.string() }))
    .output(CollectionAliasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesAliasName: t.procedure
    .input(
      v.object({
        aliasName: v.string(),
        collection_name: v.pipe(
          v.string(),
          v.description('Name of the collection you wish to map the alias to'),
        ),
      }),
    )
    .output(CollectionAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesAliasName: t.procedure
    .input(v.object({ aliasName: v.string() }))
    .output(CollectionAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
