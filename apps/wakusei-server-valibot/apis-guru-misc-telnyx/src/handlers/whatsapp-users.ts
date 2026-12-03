import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ whatsapp_user_id: v.string() }))
  .output(v.partial(v.object({ data: WhatsAppUserSchema })))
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
    v.object({
      whatsapp_user_id: v.string(),
      webhook_url: v.pipe(
        v.string(),
        v.description('The desired URL to set for your WhatsApp webhook endpoint.'),
        v.metadata({ examples: ['https://mywebhook.com/example/endpoint'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
