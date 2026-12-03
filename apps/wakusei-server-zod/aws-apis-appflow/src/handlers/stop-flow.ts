import { os } from '@orpc/server'
import * as z from 'zod'
import { StopFlowResponseSchema } from '../components'

export const postStopFlow = os
  .route({
    method: 'POST',
    path: '/stop-flow',
    description:
      ' Deactivates the existing flow. For on-demand flows, this operation returns an <code>unsupportedOperationException</code> error message. For schedule and event-triggered flows, this operation deactivates the flow. ',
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
    }),
  )
  .output(StopFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
