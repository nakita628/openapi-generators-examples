import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(ConversationRecapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
