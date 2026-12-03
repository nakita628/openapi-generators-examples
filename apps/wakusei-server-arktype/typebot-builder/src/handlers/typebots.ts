import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName = os
  .route({
    method: 'GET',
    path: '/typebots/{typebotId}/results/{resultId}/blocks/{blockId}/{fileName}',
  })
  .input(
    type({
      typebotId: type('string'),
      resultId: type('string'),
      blockId: type('string'),
      fileName: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypebotsTypebotIdWhatsappMediaMediaId = os
  .route({ method: 'GET', path: '/typebots/{typebotId}/whatsapp/media/{mediaId}' })
  .input(type({ typebotId: type('string'), mediaId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypebotsTypebotIdWhatsappMediaPreviewMediaId = os
  .route({ method: 'GET', path: '/typebots/{typebotId}/whatsapp/media/preview/{mediaId}' })
  .input(type({ typebotId: type('string'), mediaId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
