import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ConnectionId: type('string')
        .and(/^[a-zA-Z0-9+\/=]{1,1024}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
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
    type({
      DeviceSerialNumber: type('string')
        .and(/^(\w+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(' The serial number of the dongle. '),
      AssetId: type('string')
        .and(/^(\w+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(' The ID of the Outpost server. '),
      ClientPublicKey: type('string')
        .and(/^[a-zA-Z0-9\/+]{43}=$/)
        .narrow((data, ctx) => [...data].length === 44 || ctx.mustBe('exactly 44 characters'))
        .describe(' The public key of the client. '),
      NetworkInterfaceDeviceIndex: type('number.integer >= 0 & number.integer <= 1').describe(
        ' The device index of the network interface on the Outpost server. ',
      ),
    }),
  )
  .output(StartConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
