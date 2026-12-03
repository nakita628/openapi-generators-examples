import { os } from '@orpc/server'
import * as z from 'zod'

export const getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName = os
  .route({
    method: 'GET',
    path: '/typebots/{typebotId}/results/{resultId}/blocks/{blockId}/{fileName}',
  })
  .input(
    z.object({
      typebotId: z.string(),
      resultId: z.string(),
      blockId: z.string(),
      fileName: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypebotsTypebotIdWhatsappMediaMediaId = os
  .route({ method: 'GET', path: '/typebots/{typebotId}/whatsapp/media/{mediaId}' })
  .input(z.object({ typebotId: z.string(), mediaId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypebotsTypebotIdWhatsappMediaPreviewMediaId = os
  .route({ method: 'GET', path: '/typebots/{typebotId}/whatsapp/media/preview/{mediaId}' })
  .input(z.object({ typebotId: z.string(), mediaId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
