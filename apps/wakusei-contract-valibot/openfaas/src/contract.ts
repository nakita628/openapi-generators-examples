import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.array(FunctionStatusSchema)),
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
      v.object({
        functionName: v.string(),
        serviceName: v.pipe(
          v.string(),
          v.description('Name of deployed function'),
          v.metadata({ examples: ['nodeinfo'] }),
        ),
        namespace: v.pipe(
          v.string(),
          v.description('Namespace the function is deployed to.'),
          v.metadata({ examples: ['openfaas-fn'] }),
        ),
        replicas: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Number of replicas to scale to'),
          v.metadata({ examples: [2] }),
        ),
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
    .input(v.object({ functionName: v.string(), namespace: v.optional(v.string()) })),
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
      v.object({
        name: v.string(),
        namespace: v.optional(v.string()),
        instance: v.optional(v.string()),
        tail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        follow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
    .input(v.object({ functionName: v.string() })),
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
    .input(v.object({ functionName: v.string(), namespace: v.string() })),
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
    .input(v.object({ functionName: v.string() })),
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
    .input(v.object({ functionName: v.string(), namespace: v.string() })),
}
