import { os } from '@orpc/server'
import * as z from 'zod'
import { ConversationRecapResponseSchema } from '../components'

export const getNotetaker202609ConversationRecapObjectTypeIdObjectId = os
  .route({
    method: 'GET',
    path: '/notetaker/2026-09/conversation/recap/{objectTypeId}/{objectId}',
    tags: ['Basic'],
    summary: 'Retrieve conversation recap data',
    description:
      'Retrieve a recap of a conversation based on the specified object type and object ID. This endpoint provides a variety of insights related to the conversation, including summary, action items, questions asked, call stats, participants, and recording URL.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectTypeId: z.string().meta({ examples: [null] }),
    }),
  )
  .output(ConversationRecapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
