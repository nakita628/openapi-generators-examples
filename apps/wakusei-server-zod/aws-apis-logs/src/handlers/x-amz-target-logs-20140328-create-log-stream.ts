import { os } from '@orpc/server'
import { CreateLogStreamRequestSchema } from '../components'

export const postXAmzTargetLogs20140328CreateLogStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.CreateLogStream',
    description:
      "<p>Creates a log stream for the specified log group. A log stream is a sequence of log events that originate from a single source, such as an application instance or a resource that is being monitored.</p> <p>There is no limit on the number of log streams that you can create for a log group. There is a limit of 50 TPS on <code>CreateLogStream</code> operations, after which transactions are throttled.</p> <p>You must use the following guidelines when naming a log stream:</p> <ul> <li> <p>Log stream names must be unique within the log group.</p> </li> <li> <p>Log stream names can be between 1 and 512 characters long.</p> </li> <li> <p>Don't use ':' (colon) or '*' (asterisk) characters.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(CreateLogStreamRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
