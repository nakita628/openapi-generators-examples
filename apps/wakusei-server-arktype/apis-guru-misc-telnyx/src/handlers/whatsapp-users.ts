import { os } from '@orpc/server'
import { type } from 'arktype'
import { WhatsAppUserSchema } from '../components'

export const getWhatsappUsersWhatsappUserId = os
  .route({
    method: 'GET',
    path: '/whatsapp_users/{whatsapp_user_id}',
    tags: ['WhatsApp Users'],
    summary: 'Get User',
    description: 'Retrieve WhatsApp user information.',
    successDescription: 'Successful response',
  })
  .input(type({ whatsapp_user_id: type('string') }))
  .output(type({ 'data?': WhatsAppUserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWhatsappUsersWhatsappUserId = os
  .route({
    method: 'PATCH',
    path: '/whatsapp_users/{whatsapp_user_id}',
    tags: ['WhatsApp Users'],
    summary: 'Update WhatsApp User',
    description: 'Update webhook URL used for a given WhatsApp user.',
    successStatus: 204,
    successDescription: 'Request successful, empty response body.',
  })
  .input(
    type({
      whatsapp_user_id: type('string'),
      webhook_url: type('string').describe(
        'The desired URL to set for your WhatsApp webhook endpoint.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
