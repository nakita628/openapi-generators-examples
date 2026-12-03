import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SchemasDeploymentResponseSchema, SchemasPredictionResponseSchema } from '../components'

const t = initTRPC.create()

export const deploymentsRouter = t.router({
  getDeployments: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A URL pointing to the next page of deployment objects if any',
            }),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A URL pointing to the previous page of deployment objects if any',
            }),
          ),
          results: Schema.optionalKey(
            Schema.Array(SchemasDeploymentResponseSchema).annotate({
              description: 'An array containing a page of deployment objects',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hardware: Schema.String.annotate({
            description:
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          }),
          max_instances: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(20),
          ).annotate({ description: 'The maximum number of instances for scaling.' }),
          min_instances: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5),
          ).annotate({ description: 'The minimum number of instances for scaling.' }),
          model: Schema.String.annotate({
            description:
              'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
          }),
          name: Schema.String.annotate({ description: 'The name of the deployment.' }),
          version: Schema.String.annotate({
            description: 'The 64-character string ID of the model version that you want to deploy.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemasDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemasDeploymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deployment_owner: Schema.String,
          deployment_name: Schema.String,
          hardware: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
            }),
          ),
          max_instances: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(20),
            ).annotate({ description: 'The maximum number of instances for scaling.' }),
          ),
          min_instances: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ).annotate({ description: 'The minimum number of instances for scaling.' }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the model version that you want to deploy',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemasDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentsDeploymentOwnerDeploymentNamePredictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deployment_owner: Schema.String,
          deployment_name: Schema.String,
          input: Schema.Struct({}).annotate({
            description:
              "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
            jsonSchemaExamples: [
              { prompt: 'Tell me a joke', system_prompt: 'You are a helpful assistant' },
            ],
          }),
          stream: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
            }),
          ),
          webhook: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
              jsonSchemaExamples: ['https://example.com/my-webhook-handler'],
            }),
          ),
          webhook_events_filter: Schema.optionalKey(
            Schema.Array(Schema.Literals(['start', 'output', 'logs', 'completed'])).annotate({
              description:
                'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
              jsonSchemaExamples: [['start', 'completed']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemasPredictionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
