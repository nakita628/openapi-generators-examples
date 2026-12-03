import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteConnectorProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteConnectorProfileRouter = t.router({
  postDeleteConnectorProfile: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
