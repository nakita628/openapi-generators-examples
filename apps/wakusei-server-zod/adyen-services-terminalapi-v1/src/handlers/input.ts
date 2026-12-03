import { os } from '@orpc/server'
import { InputRequestSchema, InputResponseSchema } from '../components'

export const postInput = os
  .route({
    method: 'POST',
    path: '/input',
    summary: 'Input Request',
    description:
      'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
    successDescription:
      'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
  })
  .input(InputRequestSchema)
  .output(InputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
