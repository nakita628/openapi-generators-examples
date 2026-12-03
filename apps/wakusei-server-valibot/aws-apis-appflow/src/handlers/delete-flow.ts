import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      flowName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      ),
      forceDelete: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
          ),
        ),
      ),
    }),
  )
  .output(DeleteFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
