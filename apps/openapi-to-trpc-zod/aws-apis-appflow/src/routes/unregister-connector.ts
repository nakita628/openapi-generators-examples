import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UnregisterConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const unregisterConnectorRouter = t.router({
  postUnregisterConnector: t.procedure
    .input(
      z.object({
        connectorLabel: z
          .string()
          .regex(/[a-zA-Z0-9][\w!@#.-]+/)
          .max(256)
          .meta({
            description:
              'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
          }),
        forceDelete: z
          .boolean()
          .meta({
            description:
              'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
          })
          .exactOptional(),
      }),
    )
    .output(UnregisterConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
