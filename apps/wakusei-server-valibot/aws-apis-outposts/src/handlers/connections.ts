import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetConnectionResponseSchema, StartConnectionResponseSchema } from '../components'

export const getConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{ConnectionId}',
    description:
      '<note> <p> Amazon Web Services uses this action to install Outpost servers.</p> </note> <p> Gets information about the specified connection. </p> <p> Use CloudTrail to monitor this action or Amazon Web Services managed policy for Amazon Web Services Outposts to secure it. For more information, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/security-iam-awsmanpol.html"> Amazon Web Services managed policies for Amazon Web Services Outposts</a> and <a href="https://docs.aws.amazon.com/outposts/latest/userguide/logging-using-cloudtrail.html"> Logging Amazon Web Services Outposts API calls with Amazon Web Services CloudTrail</a> in the <i>Amazon Web Services Outposts User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConnectionId: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9+\/=]{1,1024}$/),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
    }),
  )
  .output(GetConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnections = os
  .route({
    method: 'POST',
    path: '/connections',
    description:
      '<note> <p> Amazon Web Services uses this action to install Outpost servers.</p> </note> <p> Starts the connection required for Outpost server installation. </p> <p> Use CloudTrail to monitor this action or Amazon Web Services managed policy for Amazon Web Services Outposts to secure it. For more information, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/security-iam-awsmanpol.html"> Amazon Web Services managed policies for Amazon Web Services Outposts</a> and <a href="https://docs.aws.amazon.com/outposts/latest/userguide/logging-using-cloudtrail.html"> Logging Amazon Web Services Outposts API calls with Amazon Web Services CloudTrail</a> in the <i>Amazon Web Services Outposts User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DeviceSerialNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^(\w+)$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(' The serial number of the dongle. '),
      ),
      AssetId: v.pipe(
        v.pipe(v.string(), v.regex(/^(\w+)$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(' The ID of the Outpost server. '),
      ),
      ClientPublicKey: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/+]{43}=$/), v.codePoints(44)),
        v.description(' The public key of the client. '),
      ),
      NetworkInterfaceDeviceIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
        v.description(' The device index of the network interface on the Outpost server. '),
      ),
    }),
  )
  .output(StartConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
