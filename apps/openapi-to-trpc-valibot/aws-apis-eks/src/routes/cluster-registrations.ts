import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConnectorConfigProviderSchema,
  DeregisterClusterResponseSchema,
  RegisterClusterResponseSchema,
  StringSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const clusterRegistrationsRouter = t.router({
  deleteClusterRegistrationsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(DeregisterClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterRegistrations: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
            v.minCodePoints(1),
            v.maxCodePoints(100),
          ),
          v.description('Define a unique name for this cluster for your Region.'),
        ),
        connectorConfig: v.pipe(
          v.partial(
            v.object({
              roleArn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
                  ),
                ),
              ]),
              provider: v.intersect([
                ConnectorConfigProviderSchema,
                v.pipe(
                  v.any(),
                  v.description('The cloud provider for the target cluster to connect.'),
                ),
              ]),
            }),
          ),
          v.description('The configuration sent to a cluster for configuration.'),
        ),
        clientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
            ),
          ),
        ),
      }),
    )
    .output(RegisterClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
