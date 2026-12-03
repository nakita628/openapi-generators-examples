import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectorTypeSchema, DescribeConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorsRouter = t.router({
  postDescribeConnectors: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          connectorTypes: v.pipe(
            v.pipe(v.array(ConnectorTypeSchema), v.minLength(0), v.maxLength(100)),
            v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
          ),
        }),
      ),
    )
    .output(DescribeConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
