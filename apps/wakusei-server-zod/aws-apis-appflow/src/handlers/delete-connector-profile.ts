import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteConnectorProfileResponseSchema } from '../components'

export const postDeleteConnectorProfile = os
  .route({
    method: 'POST',
    path: '/delete-connector-profile',
    description: ' Enables you to delete an existing connector profile. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      connectorProfileName: z
        .string()
        .regex(/[\w\/!@#+=.-]+/)
        .max(256)
        .meta({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        }),
      forceDelete: z
        .boolean()
        .meta({
          description:
            ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        })
        .exactOptional(),
    }),
  )
  .output(DeleteConnectorProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
