import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteConnectorProfileResponseSchema } from '../components'

export const postDeleteConnectorProfile = os
  .route({
    method: 'POST',
    path: '/delete-connector-profile',
    description: ' Enables you to delete an existing connector profile. ',
    successDescription: 'Success',
  })
  .input(
    type({
      connectorProfileName: type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        ),
      'forceDelete?': type('boolean').describe(
        ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
      ),
    }),
  )
  .output(DeleteConnectorProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
