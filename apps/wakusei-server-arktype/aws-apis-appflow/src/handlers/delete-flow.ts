import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteFlowResponseSchema } from '../components'

export const postDeleteFlow = os
  .route({
    method: 'POST',
    path: '/delete-flow',
    description:
      ' Enables your application to delete an existing flow. Before deleting the flow, Amazon AppFlow validates the request by checking the flow configuration and status. You can delete flows one at a time. ',
    successDescription: 'Success',
  })
  .input(
    type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      'forceDelete?': type('boolean').describe(
        ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
      ),
    }),
  )
  .output(DeleteFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
