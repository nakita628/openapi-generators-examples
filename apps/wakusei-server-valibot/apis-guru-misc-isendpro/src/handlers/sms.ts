import { os } from '@orpc/server'
import { SMSReponseSchema, SmsUniqueRequestSchema } from '../components'

export const postSms = os
  .route({
    method: 'POST',
    path: '/sms',
    tags: ['sms'],
    summary: 'Envoyer un sms',
    description: 'Envoi un sms vers un unique destinataire',
    successDescription: 'Reponse OK',
  })
  .input(SmsUniqueRequestSchema)
  .output(SMSReponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
