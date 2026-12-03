import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName = os
  .route({
    method: 'GET',
    path: '/typebots/{typebotId}/results/{resultId}/blocks/{blockId}/{fileName}',
  })
  .input(
    v.object({
      typebotId: v.string(),
      resultId: v.string(),
      blockId: v.string(),
      fileName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypebotsTypebotIdWhatsappMediaMediaId = os
  .route({ method: 'GET', path: '/typebots/{typebotId}/whatsapp/media/{mediaId}' })
  .input(v.object({ typebotId: v.string(), mediaId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypebotsTypebotIdWhatsappMediaPreviewMediaId = os
  .route({ method: 'GET', path: '/typebots/{typebotId}/whatsapp/media/preview/{mediaId}' })
  .input(v.object({ typebotId: v.string(), mediaId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
