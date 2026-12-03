import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRecommendationsResponseSchema } from '../components'

export const postRecommendations = os
  .route({
    method: 'POST',
    path: '/recommendations',
    description:
      " Returns a list of a specified insight's recommendations. Each recommendation includes a list of related metrics and a list of related events. ",
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      InsightId: type('string')
        .and(/^[\w-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(' The ID of the requested insight. '),
      'Locale?': type(
        "'DE_DE' | 'EN_US' | 'EN_GB' | 'ES_ES' | 'FR_FR' | 'IT_IT' | 'JA_JP' | 'KO_KR' | 'PT_BR' | 'ZH_CN' | 'ZH_TW'",
      ).describe('A locale that specifies the language to use for recommendations.'),
      'AccountId?': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('The ID of the Amazon Web Services account. '),
    }),
  )
  .output(ListRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
