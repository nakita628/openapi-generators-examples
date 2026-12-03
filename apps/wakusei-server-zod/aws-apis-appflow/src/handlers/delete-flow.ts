import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      flowName: z
        .string()
        .regex(/[a-zA-Z0-9][\w!@#.-]+/)
        .max(256)
        .meta({
          description:
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        }),
      forceDelete: z
        .boolean()
        .meta({
          description:
            ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
        })
        .exactOptional(),
    }),
  )
  .output(DeleteFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
