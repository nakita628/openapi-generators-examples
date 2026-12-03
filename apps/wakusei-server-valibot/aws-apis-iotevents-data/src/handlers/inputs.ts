import { os } from '@orpc/server'
import * as v from 'valibot'
import { BatchPutMessageResponseSchema, MessageSchema } from '../components'

export const postInputsMessages = os
  .route({
    method: 'POST',
    path: '/inputs/messages',
    description:
      'Sends a set of messages to the IoT Events system. Each message payload is transformed into the input you specify (<code>"inputName"</code>) and ingested into any detectors that monitor that input. If multiple messages are sent, the order in which the messages are processed isn\'t guaranteed. To guarantee ordering, you must send messages one at a time and wait for a successful response.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      messages: v.pipe(
        v.pipe(v.array(MessageSchema), v.minLength(1)),
        v.description(
          'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
        ),
      ),
    }),
  )
  .output(BatchPutMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
