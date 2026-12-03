import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CalculationExecutionStateSchema,
  ListCalculationExecutionsResponseSchema,
  SessionIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListCalculationExecutionsRouter = t.router({
  postXAmzTargetAmazonAthenaListCalculationExecutions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SessionId: z.intersection(
          SessionIdSchema,
          z.any().meta({ description: 'The session ID.' }),
        ),
        StateFilter: z
          .intersection(
            CalculationExecutionStateSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter for a specific calculation execution state. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCalculationExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
