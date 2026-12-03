import { os } from '@orpc/server'
import { type } from 'arktype'
import { AiCallResponseSchema, RegisterFinVoiceCallRequestSchema } from '../components'

export const postFinVoiceRegister = os
  .route({
    method: 'POST',
    path: '/fin_voice/register',
    tags: ['Calls'],
    summary: 'Register a Fin Voice call',
    description:
      'Register a Fin Voice call with Intercom. This endpoint creates an external reference\nthat links an external call identifier to an Intercom call and conversation.\n\nThe call can be from different sources:\n- AWS Connect (default)\n- Five9\n- Zoom Phone\n- NICE CXone\n- Dialpad\n- Generic\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(RegisterFinVoiceCallRequestSchema)
  .output(AiCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinVoiceCollectId = os
  .route({
    method: 'GET',
    path: '/fin_voice/collect/{id}',
    tags: ['Calls'],
    summary: 'Collect Fin Voice call by ID',
    description:
      'Retrieve information about a Fin Voice call using the external reference ID.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AiCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinVoiceExternalIdExternalId = os
  .route({
    method: 'GET',
    path: '/fin_voice/external_id/{external_id}',
    tags: ['Calls'],
    summary: 'Collect Fin Voice call by external ID',
    description:
      'Retrieve information about a Fin Voice call using the external call identifier.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(type({ external_id: type('string') }))
  .output(AiCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinVoicePhoneNumberPhoneNumber = os
  .route({
    method: 'GET',
    path: '/fin_voice/phone_number/{phone_number}',
    tags: ['Calls'],
    summary: 'Collect Fin Voice call by phone number',
    description:
      'Retrieve information about a Fin Voice call using the phone number.\n\nReturns the most recent matched call for the given phone number, ordered by creation date.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(type({ phone_number: type('string') }))
  .output(AiCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinVoiceConversationConversationId = os
  .route({
    method: 'GET',
    path: '/fin_voice/conversation/{conversation_id}',
    tags: ['Calls'],
    summary: 'Collect Fin Voice calls by conversation ID',
    description:
      'Retrieve information about Fin Voice calls associated with a conversation.\n\nReturns all matched calls for the given conversation ID. A conversation may have multiple associated calls.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(type({ conversation_id: type('string') }))
  .output(type(AiCallResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
