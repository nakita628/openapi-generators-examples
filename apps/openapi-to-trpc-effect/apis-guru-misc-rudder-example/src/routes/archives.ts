import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchivesExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          directives: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          techniques: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['all (default)', 'none', 'directives', 'techniques', 'groups']),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchivesImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('import').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ archiveImported: Schema.optionalKey(Schema.Boolean) }).annotate({
            description: 'Details about archive import process',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
