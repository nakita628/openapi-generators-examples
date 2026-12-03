import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDeviceResponseSchema } from '../components'

export const getDeviceDeviceArn = os
  .route({
    method: 'GET',
    path: '/device/{deviceArn}',
    description:
      '<p>Retrieves the devices available in Amazon Braket.</p> <note> <p>For backwards compatibility with older versions of BraketSchemas, OpenQASM information is omitted from GetDevice API calls. To get this information the user-agent needs to present a recent version of the BraketSchemas (1.8.0 or later). The Braket SDK automatically reports this for you. If you do not see OpenQASM results in the GetDevice response when using a Braket SDK, you may need to set AWS_EXECUTION_ENV environment variable to configure user-agent. See the code examples provided below for how to do this for the AWS CLI, Boto3, and the Go, Java, and JavaScript/TypeScript SDKs.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ deviceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }))
  .output(GetDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
