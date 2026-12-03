import { os } from '@orpc/server'
import { DisplayRequestSchema, DisplayResponseSchema } from '../components'

export const postDisplay = os
  .route({
    method: 'POST',
    path: '/display',
    summary: 'Display Request',
    description:
      'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
    successDescription:
      'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
  })
  .input(DisplayRequestSchema)
  .output(DisplayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
