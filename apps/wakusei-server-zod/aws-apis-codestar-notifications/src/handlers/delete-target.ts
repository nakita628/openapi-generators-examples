import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteTargetResultSchema } from '../components'

export const postDeleteTarget = os
  .route({
    method: 'POST',
    path: '/deleteTarget',
    description: 'Deletes a specified target for notifications.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TargetAddress: z
        .string()
        .min(1)
        .max(320)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
        }),
      ForceUnsubscribeAll: z
        .boolean()
        .meta({
          description:
            'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
        })
        .exactOptional(),
    }),
  )
  .output(DeleteTargetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
