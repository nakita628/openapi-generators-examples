import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConnectorConfigProviderSchema,
  DeregisterClusterResponseSchema,
  RegisterClusterResponseSchema,
  StringSchema,
  TagValueSchema,
} from '../components'

export const deleteClusterRegistrationsName = os
  .route({
    method: 'DELETE',
    path: '/cluster-registrations/{name}',
    description: 'Deregisters a connected cluster to remove it from the Amazon EKS control plane.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string() }))
  .output(DeregisterClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterRegistrations = os
  .route({
    method: 'POST',
    path: '/cluster-registrations',
    description:
      '<p>Connects a Kubernetes cluster to the Amazon EKS control plane. </p> <p>Any Kubernetes cluster can be connected to the Amazon EKS control plane to view current information about the cluster and its nodes. </p> <p>Cluster connection requires two steps. First, send a <code> <a>RegisterClusterRequest</a> </code> to add it to the Amazon EKS control plane.</p> <p>Second, a <a href="https://amazon-eks.s3.us-west-2.amazonaws.com/eks-connector/manifests/eks-connector/latest/eks-connector.yaml">Manifest</a> containing the <code>activationID</code> and <code>activationCode</code> must be applied to the Kubernetes cluster through it\'s native provider to provide visibility.</p> <p>After the Manifest is updated and applied, then the connected cluster is visible to the Amazon EKS control plane. If the Manifest is not applied within three days, then the connected cluster will no longer be visible and must be deregistered. See <a>DeregisterCluster</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
        .min(1)
        .max(100)
        .meta({ description: 'Define a unique name for this cluster for your Region.' }),
      connectorConfig: z
        .object({
          roleArn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
                }),
            )
            .exactOptional(),
          provider: z
            .intersection(
              ConnectorConfigProviderSchema,
              z
                .any()
                .meta({ description: 'The cloud provider for the target cluster to connect.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The configuration sent to a cluster for configuration.' }),
      clientRequestToken: z
        .string()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
        })
        .exactOptional(),
    }),
  )
  .output(RegisterClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
