import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      flowName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      ),
    }),
  )
  .output(StopFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
