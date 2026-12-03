import { os } from '@orpc/server'
import { GetTestGridSessionRequestSchema, GetTestGridSessionResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetTestGridSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetTestGridSession',
    description:
      '<p>A session is an instance of a browser created through a <code>RemoteWebDriver</code> with the URL from <a>CreateTestGridUrlResult$url</a>. You can use the following to look up sessions:</p> <ul> <li> <p>The session ARN (<a>GetTestGridSessionRequest$sessionArn</a>).</p> </li> <li> <p>The project ARN and a session ID (<a>GetTestGridSessionRequest$projectArn</a> and <a>GetTestGridSessionRequest$sessionId</a>).</p> </li> </ul> <p/>',
    successDescription: 'Success',
  })
  .input(GetTestGridSessionRequestSchema)
  .output(GetTestGridSessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
