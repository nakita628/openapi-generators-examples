import { os } from '@orpc/server'
import * as z from 'zod'

export const getSurveyResponsesConversationUuid = os
  .route({
    method: 'GET',
    path: '/survey/responses/{conversation_uuid}',
    tags: ['CSAT Survey Page'],
    summary: 'Get CSAT survey page',
    description:
      'You can redirect the client to this URL, instead of implementing the CSAT survey component yourself.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      conversation_uuid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
