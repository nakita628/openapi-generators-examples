import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CalculationExecutionStateSchema,
  ListCalculationExecutionsResponseSchema,
  SessionIdSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaListCalculationExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
    description:
      'Lists the calculations that have been submitted to a session in descending order. Newer calculations are listed first; older calculations are listed later.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
      'StateFilter?': type(CalculationExecutionStateSchema).and(
        type('unknown').describe(
          '<p>A filter for a specific calculation execution state. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        ),
      ),
    }),
  )
  .output(ListCalculationExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
