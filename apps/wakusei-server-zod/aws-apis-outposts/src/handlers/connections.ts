import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ConnectionId: z
        .string()
        .regex(/^[a-zA-Z0-9+\/=]{1,1024}$/)
        .min(1)
        .max(1024),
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
    z.object({
      DeviceSerialNumber: z
        .string()
        .regex(/^(\w+)$/)
        .min(1)
        .max(100)
        .meta({ description: ' The serial number of the dongle. ' }),
      AssetId: z
        .string()
        .regex(/^(\w+)$/)
        .min(1)
        .max(100)
        .meta({ description: ' The ID of the Outpost server. ' }),
      ClientPublicKey: z
        .string()
        .regex(/^[a-zA-Z0-9\/+]{43}=$/)
        .length(44)
        .meta({ description: ' The public key of the client. ' }),
      NetworkInterfaceDeviceIndex: z
        .int()
        .min(0)
        .max(1)
        .meta({
          description: ' The device index of the network interface on the Outpost server. ',
        }),
    }),
  )
  .output(StartConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
