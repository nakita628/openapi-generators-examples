import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRecommendationsResponseSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  postRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          InsightId: Schema.String.check(
            Schema.isPattern(/^[\w-]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: ' The ID of the requested insight. ' }),
          Locale: Schema.optionalKey(
            Schema.Literals([
              'DE_DE',
              'EN_US',
              'EN_GB',
              'ES_ES',
              'FR_FR',
              'IT_IT',
              'JA_JP',
              'KO_KR',
              'PT_BR',
              'ZH_CN',
              'ZH_TW',
            ]).annotate({
              description: 'A locale that specifies the language to use for recommendations.',
            }),
          ),
          AccountId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d{12}$/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ).annotate({ description: 'The ID of the Amazon Web Services account. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
