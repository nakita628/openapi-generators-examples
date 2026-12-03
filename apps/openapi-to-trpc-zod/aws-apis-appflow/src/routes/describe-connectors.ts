import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectorTypeSchema, DescribeConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorsRouter = t.router({
  postDescribeConnectors: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        connectorTypes: z
          .array(ConnectorTypeSchema)
          .min(0)
          .max(100)
          .meta({
            description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
