import { os } from '@orpc/server'
import { HLRReponseSchema, HLRrequestSchema } from '../components'

export const postHlr = os
  .route({
    method: 'POST',
    path: '/hlr',
    tags: ['hlr'],
    summary: "Vérifier la validité d'un numéro",
    description: 'Réalise un lookup HLR sur les numéros \n',
    successDescription: 'Reponse OK',
  })
  .input(HLRrequestSchema)
  .output(HLRReponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
