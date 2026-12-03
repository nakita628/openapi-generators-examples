import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DeleteFunctionRequestSchema,
  FunctionDeploymentSchema,
  FunctionStatusSchema,
  GatewayInfoSchema,
  ListNamespaceResponseSchema,
  PrometheusAlertSchema,
  SecretDescriptionSchema,
  SecretSchema,
} from './components'

export const contract = {
  getHealthz: oc.route({
    method: 'GET',
    path: '/healthz',
    tags: ['internal'],
    summary: 'Healthcheck',
    description: 'Healthcheck for the gateway, indicates if the gateway is running and available',
    successDescription: 'Healthy',
  }),
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    tags: ['internal'],
    summary: 'Prometheus metrics',
    description: 'Prometheus metrics for the gateway',
    successDescription: 'Prometheus metrics in text format',
  }),
  getSystemInfo: oc
    .route({
      method: 'GET',
      path: '/system/info',
      tags: ['system'],
      summary: 'Get info such as provider version number and provider orchestrator',
      description: 'Get system provider information',
      successDescription: 'Info result',
    })
    .output(GatewayInfoSchema),
  postSystemAlert: oc
    .route({
      method: 'POST',
      path: '/system/alert',
      tags: ['internal'],
      summary:
        'Event-sink for AlertManager, for auto-scaling\n\nInternal use for AlertManager, requires valid AlertManager alert\nJSON\n',
      description: 'Scale a function based on an alert',
      successDescription: 'Alert handled successfully',
    })
    .input(PrometheusAlertSchema),
  getSystemFunctions: oc
    .route({
      method: 'GET',
      path: '/system/functions',
      tags: ['system'],
      summary: 'Get a list of deployed functions with: stats and image digest',
      description: 'Get a list of deployed functions',
      successDescription: 'List of deployed functions.',
    })
    .output(z.array(FunctionStatusSchema)),
  postSystemFunctions: oc
    .route({
      method: 'POST',
      path: '/system/functions',
      tags: ['system'],
      summary: 'Deploy a new function.',
      description: 'Deploy a new function.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(FunctionDeploymentSchema),
  putSystemFunctions: oc
    .route({
      method: 'PUT',
      path: '/system/functions',
      tags: ['system'],
      summary: 'Update a function.',
      description: 'update a function spec',
      successDescription: 'Accepted',
    })
    .input(FunctionDeploymentSchema),
  deleteSystemFunctions: oc
    .route({
      method: 'DELETE',
      path: '/system/functions',
      tags: ['system'],
      summary: 'Remove a deployed function.',
      description: 'Remove a deployed function.',
    })
    .input(DeleteFunctionRequestSchema),
  postSystemScaleFunctionFunctionName: oc
    .route({
      method: 'POST',
      path: '/system/scale-function/{functionName}',
      tags: ['system'],
      summary: 'Scale a function to a specific replica count',
      description: 'Scale a function',
      successDescription: 'Scaling OK',
    })
    .input(
      z.object({
        functionName: z.string(),
        serviceName: z
          .string()
          .meta({ description: 'Name of deployed function', examples: ['nodeinfo'] }),
        namespace: z
          .string()
          .meta({
            description: 'Namespace the function is deployed to.',
            examples: ['openfaas-fn'],
          }),
        replicas: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Number of replicas to scale to', examples: [2] }),
      }),
    ),
  getSystemFunctionFunctionName: oc
    .route({
      method: 'GET',
      path: '/system/function/{functionName}',
      tags: ['system'],
      description: 'Get the status of a function by name',
      successDescription: 'Function Summary',
    })
    .input(z.object({ functionName: z.string(), namespace: z.string().exactOptional() })),
  getSystemSecrets: oc
    .route({
      method: 'GET',
      path: '/system/secrets',
      tags: ['system'],
      summary: 'Get a list of secret names and metadata from the provider',
      description: 'Get a list of secret names and metadata from the provider',
      successDescription: 'List of submitted secrets.',
    })
    .output(SecretDescriptionSchema),
  postSystemSecrets: oc
    .route({
      method: 'POST',
      path: '/system/secrets',
      tags: ['system'],
      description: 'Create a new secret.',
      successStatus: 201,
    })
    .input(SecretSchema),
  putSystemSecrets: oc
    .route({
      method: 'PUT',
      path: '/system/secrets',
      tags: ['system'],
      summary: 'Update a secret, the value is replaced.',
      description: 'Update a secret.',
      successDescription: 'Ok',
    })
    .input(SecretSchema),
  deleteSystemSecrets: oc
    .route({
      method: 'DELETE',
      path: '/system/secrets',
      tags: ['system'],
      description: 'Remove a secret.',
      successStatus: 204,
    })
    .input(SecretDescriptionSchema),
  getSystemLogs: oc
    .route({
      method: 'GET',
      path: '/system/logs',
      tags: ['system'],
      description: 'Get a stream of the logs for a specific function',
      successDescription: 'Newline delimited stream of log messages',
    })
    .input(
      z.object({
        name: z.string(),
        namespace: z.string().exactOptional(),
        instance: z.string().exactOptional(),
        tail: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        follow: z.stringbool().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  getSystemNamespaces: oc
    .route({
      method: 'GET',
      path: '/system/namespaces',
      tags: ['system'],
      description: 'Get a list of namespaces',
      successDescription: 'List of namespaces',
    })
    .output(ListNamespaceResponseSchema),
  postAsyncFunctionFunctionName: oc
    .route({
      method: 'POST',
      path: '/async-function/{functionName}',
      tags: ['function'],
      summary:
        'Invoke a function asynchronously in the default OpenFaaS namespace\n\nAny additional path segments and query parameters will be passed to the function as is.\n\nSee https://docs.openfaas.com/reference/async/.\n',
      description: 'Invoke a function asynchronously',
      successStatus: 202,
      successDescription: 'Request accepted and queued',
    })
    .input(z.object({ functionName: z.string() })),
  postAsyncFunctionFunctionNameNamespace: oc
    .route({
      method: 'POST',
      path: '/async-function/{functionName}.{namespace}',
      tags: ['function'],
      summary:
        'Invoke a function asynchronously in an OpenFaaS namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n\nSee https://docs.openfaas.com/reference/async/.\n',
      description: 'Invoke a function asynchronously in an OpenFaaS namespace.',
      successStatus: 202,
      successDescription: 'Request accepted and queued',
    })
    .input(z.object({ functionName: z.string(), namespace: z.string() })),
  postFunctionFunctionName: oc
    .route({
      method: 'POST',
      path: '/function/{functionName}',
      tags: ['function'],
      summary:
        'Synchronously invoke a function defined in te default OpenFaaS namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n',
      description: 'Invoke a function in the default OpenFaaS namespace.',
      successDescription: 'Value returned from function',
    })
    .input(z.object({ functionName: z.string() })),
  postFunctionFunctionNameNamespace: oc
    .route({
      method: 'POST',
      path: '/function/{functionName}.{namespace}',
      tags: ['function'],
      summary:
        'Synchronously invoke a function defined in the specified namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n',
      description: 'Invoke a function in an OpenFaaS namespace.',
      successDescription: 'Value returned from function',
    })
    .input(z.object({ functionName: z.string(), namespace: z.string() })),
}
