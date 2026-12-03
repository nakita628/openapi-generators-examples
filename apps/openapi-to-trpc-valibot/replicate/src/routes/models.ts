import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SchemasModelResponseSchema,
  SchemasPaginatedModelResponseSchema,
  SchemasPaginatedPredictionResponseSchema,
  SchemasPaginatedVersionResponseSchema,
  SchemasPredictionResponseSchema,
  SchemasTrainingResponseSchema,
  SchemasVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure
    .input(
      v.object({
        sort_by: v.optional(
          v.picklist(['model_created_at', 'latest_version_created_at']),
          'latest_version_created_at',
        ),
        sort_direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(SchemasPaginatedModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModels: t.procedure
    .input(
      v.object({
        cover_image_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's cover image. This should be an image file."),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the model.'),
            v.metadata({ examples: ['Detect hot dogs in images'] }),
          ),
        ),
        github_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's source code on GitHub."),
            v.metadata({ examples: ['https://github.com/alice/hot-dog-detector'] }),
          ),
        ),
        hardware: v.pipe(
          v.string(),
          v.description(
            'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          ),
          v.metadata({ examples: ['cpu'] }),
        ),
        license_url: v.optional(
          v.pipe(v.string(), v.description("A URL for the model's license.")),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the model. This must be unique among all models owned by the user or organization.',
          ),
          v.metadata({ examples: ['hot-dog-detector'] }),
        ),
        owner: v.pipe(
          v.string(),
          v.description(
            'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
          ),
          v.metadata({ examples: ['alice'] }),
        ),
        paper_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's paper."),
            v.metadata({ examples: ['https://arxiv.org/abs/2504.17639'] }),
          ),
        ),
        visibility: v.pipe(
          v.picklist(['public', 'private']),
          v.description(
            'Whether the model should be public or private. A public model can be viewed and run by anyone, whereas a private model can be viewed and run only by the user or organization members that own the model.',
          ),
          v.metadata({ examples: ['public'] }),
        ),
      }),
    )
    .output(SchemasModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelOwnerModelName: t.procedure
    .input(v.object({ model_owner: v.string(), model_name: v.string() }))
    .output(SchemasModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelOwnerModelName: t.procedure
    .input(v.object({ model_owner: v.string(), model_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelOwnerModelName: t.procedure
    .input(
      v.object({
        model_owner: v.string(),
        model_name: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the model.'),
            v.metadata({ examples: ['Detect hot dogs in images'] }),
          ),
        ),
        github_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's source code on GitHub."),
            v.metadata({ examples: ['https://github.com/alice/hot-dog-detector'] }),
          ),
        ),
        license_url: v.optional(
          v.pipe(v.string(), v.description("A URL for the model's license.")),
        ),
        paper_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's paper."),
            v.metadata({ examples: ['https://arxiv.org/abs/2504.17639'] }),
          ),
        ),
        readme: v.optional(
          v.pipe(
            v.string(),
            v.description('The README content of the model.'),
            v.metadata({ examples: ['# Updated README\n\nNew content here'] }),
          ),
        ),
        weights_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's weights."),
            v.metadata({ examples: ['https://huggingface.co/alice/hot-dog-detector'] }),
          ),
        ),
      }),
    )
    .output(SchemasModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelOwnerModelNameExamples: t.procedure
    .input(v.object({ model_owner: v.string(), model_name: v.string() }))
    .output(SchemasPaginatedPredictionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelOwnerModelNamePredictions: t.procedure
    .input(
      v.object({
        model_owner: v.string(),
        model_name: v.string(),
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
  getModelsModelOwnerModelNameReadme: t.procedure
    .input(v.object({ model_owner: v.string(), model_name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelOwnerModelNameVersions: t.procedure
    .input(v.object({ model_owner: v.string(), model_name: v.string() }))
    .output(SchemasPaginatedVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelOwnerModelNameVersionsVersionId: t.procedure
    .input(v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }))
    .output(SchemasVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelOwnerModelNameVersionsVersionId: t.procedure
    .input(v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelOwnerModelNameVersionsVersionIdTrainings: t.procedure
    .input(
      v.object({
        model_owner: v.string(),
        model_name: v.string(),
        version_id: v.string(),
        destination: v.pipe(
          v.string(),
          v.description(
            'A string representing the desired model to push to in the format `{destination_model_owner}/{destination_model_name}`. This should be an existing model owned by the user or organization making the API request. If the destination is invalid, the server will return an appropriate 4XX response.\n',
          ),
        ),
        input: v.pipe(
          v.object({}),
          v.description("An object containing inputs to the Cog model's `train()` function.\n"),
        ),
        webhook: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An HTTPS URL for receiving a webhook when the training completes. The webhook will be a POST request where the request body is the same as the response body of the [get training](#trainings.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.',
            ),
          ),
        ),
        webhook_events_filter: v.optional(
          v.pipe(
            v.array(v.picklist(['start', 'output', 'logs', 'completed'])),
            v.description(
              'By default, we will send requests to your webhook URL whenever there are new outputs or the training has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the training request:\n\n- `start`: immediately on training start\n- `output`: each time a training generates an output (note that trainings can generate multiple outputs)\n- `logs`: each time log output is generated by a training\n- `completed`: when the training reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the training, you would provide:\n\n```json\n{\n  "destination": "my-organization/my-model",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
            ),
          ),
        ),
      }),
    )
    .output(SchemasTrainingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
