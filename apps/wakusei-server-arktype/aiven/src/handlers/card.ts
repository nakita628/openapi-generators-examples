import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  UserCreditCardAddResponseSchema,
  UserCreditCardDeleteResponseSchema,
  UserCreditCardUpdateResponseSchema,
  UserCreditCardsListResponseSchema,
} from '../components'

export const getCard = os
  .route({
    method: 'GET',
    path: '/card',
    tags: ['Payment'],
    summary: "List user's credit cards",
    description:
      '<p>The API endpoint /v1/card is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .output(UserCreditCardsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCard = os
  .route({
    method: 'POST',
    path: '/card',
    tags: ['Payment'],
    summary: 'Add credit card for user',
    description:
      '<p>The API endpoint /v1/card is deprecated and will be removed on 2026-03-11.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .output(UserCreditCardAddResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCardCardId = os
  .route({
    method: 'PUT',
    path: '/card/{card_id}',
    tags: ['Payment'],
    summary: "Update user's credit card",
    description:
      '<p>The API endpoint /v1/card/{card_id} is deprecated and will be removed on 2026-03-11.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ card_id: type('string') }))
  .output(UserCreditCardUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCardCardId = os
  .route({
    method: 'DELETE',
    path: '/card/{card_id}',
    tags: ['Payment'],
    summary: "Delete user's credit card",
    description:
      '<p>The API endpoint /v1/card/{card_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-card/{payment_method_id} instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ card_id: type('string') }))
  .output(UserCreditCardDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
