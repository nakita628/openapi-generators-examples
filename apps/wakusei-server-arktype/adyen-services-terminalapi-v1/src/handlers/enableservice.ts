import { os } from '@orpc/server'
import { EnableServiceRequestSchema, EnableServiceResponseSchema } from '../components'

export const postEnableservice = os
  .route({
    method: 'POST',
    path: '/enableservice',
    summary: 'EnableService Request',
    description:
      'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
    successDescription:
      'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
  })
  .input(EnableServiceRequestSchema)
  .output(EnableServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
