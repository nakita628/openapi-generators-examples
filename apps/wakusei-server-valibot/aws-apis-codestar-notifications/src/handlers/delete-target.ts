import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteTargetResultSchema } from '../components'

export const postDeleteTarget = os
  .route({
    method: 'POST',
    path: '/deleteTarget',
    description: 'Deletes a specified target for notifications.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TargetAddress: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
        v.description(
          'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
        ),
      ),
      ForceUnsubscribeAll: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
          ),
        ),
      ),
    }),
  )
  .output(DeleteTargetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
