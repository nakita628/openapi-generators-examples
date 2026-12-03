import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ id: type('unknown') }))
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
  .input(type({ id: type('unknown') }))
  .output(WhatsAppDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
