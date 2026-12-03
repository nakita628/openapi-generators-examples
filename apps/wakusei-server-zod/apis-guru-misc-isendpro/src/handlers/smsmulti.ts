import { os } from '@orpc/server'
import { SMSReponseSchema, SMSRequestSchema } from '../components'

export const postSmsmulti = os
  .route({
    method: 'POST',
    path: '/smsmulti',
    tags: ['sms'],
    summary: 'Envoyer des SMS',
    description: 'Envoi de SMS vers 1 ou plusieurs destinataires\n',
    successDescription: 'Reponse OK',
  })
  .input(SMSRequestSchema)
  .output(SMSReponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
