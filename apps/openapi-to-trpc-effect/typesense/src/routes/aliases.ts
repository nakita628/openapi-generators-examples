import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CollectionAliasSchema, CollectionAliasesResponseSchema } from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure
    .output(Schema.toStandardSchemaV1(CollectionAliasesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesAliasName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ aliasName: Schema.String })))
    .output(Schema.toStandardSchemaV1(CollectionAliasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aliasName: Schema.String,
          collection_name: Schema.String.annotate({
            description: 'Name of the collection you wish to map the alias to',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionAliasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesAliasName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ aliasName: Schema.String })))
    .output(Schema.toStandardSchemaV1(CollectionAliasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
