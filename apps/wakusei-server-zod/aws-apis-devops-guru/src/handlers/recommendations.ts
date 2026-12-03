import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      NextToken: z.string().exactOptional(),
      InsightId: z
        .string()
        .regex(/^[\w-]*$/)
        .min(1)
        .max(100)
        .meta({ description: ' The ID of the requested insight. ' }),
      Locale: z
        .enum([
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
        ])
        .meta({ description: 'A locale that specifies the language to use for recommendations.' })
        .exactOptional(),
      AccountId: z
        .string()
        .regex(/^\d{12}$/)
        .length(12)
        .meta({ description: 'The ID of the Amazon Web Services account. ' })
        .exactOptional(),
    }),
  )
  .output(ListRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
