import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DomainModelResultsSchema, ListModelsResultSchema } from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure.output(Schema.toStandardSchemaV1(ListModelsResultSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postModelsModelAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String,
          language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
            Schema.withDecodingDefault(Effect.succeed('en')),
          ),
          url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainModelResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
