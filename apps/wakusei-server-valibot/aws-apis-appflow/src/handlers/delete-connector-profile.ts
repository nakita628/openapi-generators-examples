import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteConnectorProfileResponseSchema } from '../components'

export const postDeleteConnectorProfile = os
  .route({
    method: 'POST',
    path: '/delete-connector-profile',
    description: ' Enables you to delete an existing connector profile. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      connectorProfileName: v.pipe(
        v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        ),
      ),
      forceDelete: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
          ),
        ),
      ),
    }),
  )
  .output(DeleteConnectorProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
