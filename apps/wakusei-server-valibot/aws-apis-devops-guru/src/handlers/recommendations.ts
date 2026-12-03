import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NextToken: v.optional(v.string()),
      InsightId: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(' The ID of the requested insight. '),
      ),
      Locale: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('A locale that specifies the language to use for recommendations.'),
        ),
      ),
      AccountId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
          v.description('The ID of the Amazon Web Services account. '),
        ),
      ),
    }),
  )
  .output(ListRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
