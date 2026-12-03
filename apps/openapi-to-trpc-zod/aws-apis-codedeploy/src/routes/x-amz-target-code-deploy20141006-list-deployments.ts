import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApplicationNameSchema,
  DeploymentGroupNameSchema,
  DeploymentStatusListSchema,
  ExternalIdSchema,
  ListDeploymentsOutputSchema,
  TimeRangeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeployments: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        applicationName: z
          .intersection(
            ApplicationNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.</p> <note> <p>If <code>applicationName</code> is specified, then <code>deploymentGroupName</code> must be specified. If it is not specified, then <code>deploymentGroupName</code> must not be specified. </p> </note>',
              }),
          )
          .exactOptional(),
        deploymentGroupName: z
          .intersection(
            DeploymentGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of a deployment group for the specified application.</p> <note> <p>If <code>deploymentGroupName</code> is specified, then <code>applicationName</code> must be specified. If it is not specified, then <code>applicationName</code> must not be specified. </p> </note>',
              }),
          )
          .exactOptional(),
        externalId: z
          .intersection(
            ExternalIdSchema,
            z
              .any()
              .meta({
                description:
                  'The unique ID of an external resource for returning deployments linked to the external resource.',
              }),
          )
          .exactOptional(),
        includeOnlyStatuses: z
          .intersection(
            DeploymentStatusListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A subset of deployments to list by status:</p> <ul> <li> <p> <code>Created</code>: Include created deployments in the resulting list.</p> </li> <li> <p> <code>Queued</code>: Include queued deployments in the resulting list.</p> </li> <li> <p> <code>In Progress</code>: Include in-progress deployments in the resulting list.</p> </li> <li> <p> <code>Succeeded</code>: Include successful deployments in the resulting list.</p> </li> <li> <p> <code>Failed</code>: Include failed deployments in the resulting list.</p> </li> <li> <p> <code>Stopped</code>: Include stopped deployments in the resulting list.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        createTimeRange: z
          .intersection(
            TimeRangeSchema,
            z
              .any()
              .meta({
                description:
                  'A time range (start and end) for returning a subset of the list of deployments.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDeploymentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
