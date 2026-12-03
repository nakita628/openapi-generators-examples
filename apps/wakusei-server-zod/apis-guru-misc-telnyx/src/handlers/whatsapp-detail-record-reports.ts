import { os } from '@orpc/server'
import * as z from 'zod'
import {
  WhatsAppDetailReportResponseSchema,
  WhatsAppGetAllDetailReportResponseSchema,
  WhatsAppReportsReqSchema,
} from '../components'

export const getWhatsappDetailRecordReports = os
  .route({
    method: 'GET',
    path: '/whatsapp_detail_record_reports',
    tags: ['WhatsApp Detail Reports'],
    description:
      'Fetch all previous requests for WhatsApp detail reports. WhatsApp detail reports are reports for pulling all WhatsApp records. ',
    successDescription: 'Successful',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(WhatsAppGetAllDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhatsappDetailRecordReports = os
  .route({
    method: 'POST',
    path: '/whatsapp_detail_record_reports',
    tags: ['WhatsApp Detail Reports'],
    description:
      'Submit a request for new WhatsApp detail report. WhatsApp detail report pulls all raw WhatsApp data according to defined filters.',
    successDescription: 'Successful',
  })
  .input(WhatsAppReportsReqSchema)
  .output(WhatsAppDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhatsappDetailRecordReportsId = os
  .route({
    method: 'GET',
    path: '/whatsapp_detail_record_reports/{id}',
    tags: ['WhatsApp Detail Reports'],
    description: 'Fetch single whatsapp detail report by id.',
    successDescription: 'Successful',
  })
  .input(z.object({ id: z.any() }))
  .output(WhatsAppDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhatsappDetailRecordReportsId = os
  .route({
    method: 'DELETE',
    path: '/whatsapp_detail_record_reports/{id}',
    tags: ['WhatsApp Detail Reports'],
    description: 'Delete generated WhatsApp detail report by id',
    successDescription: 'Successful',
  })
  .input(z.object({ id: z.any() }))
  .output(WhatsAppDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
