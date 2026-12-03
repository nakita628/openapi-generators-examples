import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConversationRecapResponseSchema } from './components'

export const contract = {
  getNotetaker202609ConversationRecapObjectTypeIdObjectId: oc
    .route({
      method: 'GET',
      path: '/notetaker/2026-09/conversation/recap/{objectTypeId}/{objectId}',
      tags: ['Basic'],
      summary: 'Retrieve conversation recap data',
      description:
        'Retrieve a recap of a conversation based on the specified object type and object ID. This endpoint provides a variety of insights related to the conversation, including summary, action items, questions asked, call stats, participants, and recording URL.',
      successDescription: 'successful operation',
    })
    .input(type({ objectId: type('string'), objectTypeId: type('string') }))
    .output(ConversationRecapResponseSchema),
}
