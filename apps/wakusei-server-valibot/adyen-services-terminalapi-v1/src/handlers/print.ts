import { os } from '@orpc/server'
import { PrintRequestSchema, PrintResponseSchema } from '../components'

export const postPrint = os
  .route({
    method: 'POST',
    path: '/print',
    summary: 'Print Request',
    description:
      'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
    successDescription:
      'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
  })
  .input(PrintRequestSchema)
  .output(PrintResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
