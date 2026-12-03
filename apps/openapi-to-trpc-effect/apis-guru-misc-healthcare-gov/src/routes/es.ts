import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const esRouter = t.router({
  getEsBlogPageNameMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsGlossaryPageNameMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsQuestionPageNameMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsPageNameMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsStateNameMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), stateName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
