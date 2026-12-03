import { os } from '@orpc/server'
import {
  PinChangeRequestSchema,
  PinChangeResponseSchema,
  RevealPinRequestSchema,
  RevealPinResponseSchema,
} from '../components'

export const postPinsChange = os
  .route({
    method: 'POST',
    path: '/pins/change',
    tags: ['Manage card PIN'],
    summary: 'Change a card PIN',
    description:
      'Changes the personal identification number (PIN) of a specified card.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PIN Change Webservice role',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PinChangeRequestSchema)
  .output(PinChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPinsReveal = os
  .route({
    method: 'POST',
    path: '/pins/reveal',
    tags: ['Manage card PIN'],
    summary: 'Reveal a card PIN',
    description:
      'Returns an encrypted PIN block that contains the PIN of a specified card. You can use the decrypted data to reveal the PIN in your user interface.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PIN Reveal Webservice role',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(RevealPinRequestSchema)
  .output(RevealPinResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
