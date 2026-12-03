import { os } from '@orpc/server'
import * as v from 'valibot'
import { UploadMediaSchema } from '../components'

export const postWhatsappMedia = os
  .route({
    method: 'POST',
    path: '/whatsapp_media',
    tags: ['WhatsApp Media'],
    summary: 'Upload Media',
    description:
      'Upload media. Accepted media types include image/jpeg, image/png, video/mp4, video/3gpp, audio/aac, audio/ogg.',
    successDescription: 'Successful response',
  })
  .output(v.partial(v.object({ data: v.array(UploadMediaSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhatsappMediaWhatsappUserIdMediaId = os
  .route({
    method: 'GET',
    path: '/whatsapp_media/{whatsapp_user_id}/{media_id}',
    tags: ['WhatsApp Media'],
    summary: 'Download Media',
    description:
      'Retrieve uploaded media. Media is typically available for 30 days after uploading.',
    successDescription: 'Successful response',
  })
  .input(v.object({ whatsapp_user_id: v.string(), media_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhatsappMediaWhatsappUserIdMediaId = os
  .route({
    method: 'DELETE',
    path: '/whatsapp_media/{whatsapp_user_id}/{media_id}',
    tags: ['WhatsApp Media'],
    summary: 'Delete Media',
    description: 'Delete uploaded media.',
    successStatus: 204,
    successDescription: 'Request successful, empty response body.',
  })
  .input(v.object({ whatsapp_user_id: v.string(), media_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
