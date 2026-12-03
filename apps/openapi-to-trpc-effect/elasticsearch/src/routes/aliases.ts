import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IndicesUpdateAliasesActionSchema,
  IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  postAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          actions: Schema.optionalKey(
            Schema.Array(IndicesUpdateAliasesActionSchema).annotate({
              description: 'Actions to perform.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
