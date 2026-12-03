import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SchemasDeploymentResponseSchema, SchemasPredictionResponseSchema } from '../components'

const t = initTRPC.create()

export const deploymentsRouter = t.router({
  getDeployments: t.procedure
    .output(
      v.partial(
        v.object({
          next: v.pipe(
            v.nullable(v.string()),
            v.description('A URL pointing to the next page of deployment objects if any'),
          ),
          previous: v.pipe(
            v.nullable(v.string()),
            v.description('A URL pointing to the previous page of deployment objects if any'),
          ),
          results: v.pipe(
            v.array(SchemasDeploymentResponseSchema),
            v.description('An array containing a page of deployment objects'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeployments: t.procedure
    .input(
      v.object({
        hardware: v.pipe(
          v.string(),
          v.description(
            'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          ),
        ),
        max_instances: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
          v.description('The maximum number of instances for scaling.'),
        ),
        min_instances: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
          v.description('The minimum number of instances for scaling.'),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the deployment.')),
        version: v.pipe(
          v.string(),
          v.description('The 64-character string ID of the model version that you want to deploy.'),
        ),
      }),
    )
    .output(SchemasDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(v.object({ deployment_owner: v.string(), deployment_name: v.string() }))
    .output(SchemasDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(v.object({ deployment_owner: v.string(), deployment_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(
      v.object({
        deployment_owner: v.string(),
        deployment_name: v.string(),
        hardware: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
            ),
          ),
        ),
        max_instances: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
            v.description('The maximum number of instances for scaling.'),
          ),
        ),
        min_instances: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
            v.description('The minimum number of instances for scaling.'),
          ),
        ),
        version: v.optional(
          v.pipe(v.string(), v.description('The ID of the model version that you want to deploy')),
        ),
      }),
    )
    .output(SchemasDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentsDeploymentOwnerDeploymentNamePredictions: t.procedure
    .input(
      v.object({
        deployment_owner: v.string(),
        deployment_name: v.string(),
        input: v.pipe(
          v.object({}),
          v.description(
            "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
          ),
          v.metadata({
            examples: [{ prompt: 'Tell me a joke', system_prompt: 'You are a helpful assistant' }],
          }),
        ),
        stream: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
            ),
          ),
        ),
        webhook: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
            ),
            v.metadata({ examples: ['https://example.com/my-webhook-handler'] }),
          ),
        ),
        webhook_events_filter: v.optional(
          v.pipe(
            v.array(v.picklist(['start', 'output', 'logs', 'completed'])),
            v.description(
              'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
            ),
            v.metadata({ examples: [['start', 'completed']] }),
          ),
        ),
      }),
    )
    .output(SchemasPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
