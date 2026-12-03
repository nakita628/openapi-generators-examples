import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      conversation_uuid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
