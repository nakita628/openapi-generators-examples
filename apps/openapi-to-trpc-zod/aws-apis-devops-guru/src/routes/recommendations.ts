import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRecommendationsResponseSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  postRecommendations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
