import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionAliasSchema, CollectionAliasesResponseSchema } from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure.output(CollectionAliasesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAliasesAliasName: t.procedure
    .input(z.object({ aliasName: z.string() }))
    .output(CollectionAliasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesAliasName: t.procedure
    .input(
      z.object({
        aliasName: z.string(),
        collection_name: z
          .string()
          .meta({ description: 'Name of the collection you wish to map the alias to' }),
      }),
    )
    .output(CollectionAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesAliasName: t.procedure
    .input(z.object({ aliasName: z.string() }))
    .output(CollectionAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
