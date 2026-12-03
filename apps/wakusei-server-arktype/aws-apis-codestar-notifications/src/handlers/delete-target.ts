import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteTargetResultSchema } from '../components'

export const postDeleteTarget = os
  .route({
    method: 'POST',
    path: '/deleteTarget',
    description: 'Deletes a specified target for notifications.',
    successDescription: 'Success',
  })
  .input(
    type({
      TargetAddress: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
        ),
      'ForceUnsubscribeAll?': type('boolean').describe(
        'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
      ),
    }),
  )
  .output(DeleteTargetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
