import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EnvironmentAccountConnectionRequesterAccountTypeSchema,
  EnvironmentAccountConnectionStatusListSchema,
  ListEnvironmentAccountConnectionsOutputSchema,
  ResourceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentAccountConnections: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        environmentName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  "The environment name that's associated with each listed environment account connection.",
              }),
          )
          .exactOptional(),
        requestedBy: z.intersection(
          EnvironmentAccountConnectionRequesterAccountTypeSchema,
          z
            .any()
            .meta({
              description:
                'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
            }),
        ),
        statuses: z
          .intersection(
            EnvironmentAccountConnectionStatusListSchema,
            z
              .any()
              .meta({
                description: 'The status details for each listed environment account connection.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEnvironmentAccountConnectionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
