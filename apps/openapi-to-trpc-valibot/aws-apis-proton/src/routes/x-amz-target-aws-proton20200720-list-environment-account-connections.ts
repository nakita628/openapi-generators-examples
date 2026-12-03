import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        environmentName: v.optional(
          v.intersect([
            ResourceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "The environment name that's associated with each listed environment account connection.",
              ),
            ),
          ]),
        ),
        requestedBy: v.intersect([
          EnvironmentAccountConnectionRequesterAccountTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
            ),
          ),
        ]),
        statuses: v.optional(
          v.intersect([
            EnvironmentAccountConnectionStatusListSchema,
            v.pipe(
              v.any(),
              v.description('The status details for each listed environment account connection.'),
            ),
          ]),
        ),
      }),
    )
    .output(ListEnvironmentAccountConnectionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
