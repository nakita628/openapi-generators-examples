import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
  .input(v.object({ id: v.any() }))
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
  .input(v.object({ id: v.any() }))
  .output(WhatsAppDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
