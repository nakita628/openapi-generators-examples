import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      conversation_uuid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
