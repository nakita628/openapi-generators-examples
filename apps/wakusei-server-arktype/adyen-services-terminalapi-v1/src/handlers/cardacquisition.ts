import { os } from '@orpc/server'
import { CardAcquisitionRequestSchema, CardAcquisitionResponseSchema } from '../components'

export const postCardacquisition = os
  .route({
    method: 'POST',
    path: '/cardacquisition',
    summary: 'CardAcquisition Request',
    description:
      'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
    successDescription:
      'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
  })
  .input(CardAcquisitionRequestSchema)
  .output(CardAcquisitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
