import { os } from '@orpc/server'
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

export const getModels = os
  .route({
    method: 'GET',
    path: '/models',
    summary: 'List public models',
    description:
      'Get a paginated list of public models.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models\n```\n\nThe response will be a pagination object containing a list of model objects.\n\nSee the [`models.get`](#models.get) docs for more details about the model object.\n\n## Sorting\n\nYou can sort the results using the `sort_by` and `sort_direction` query parameters.\n\nFor example, to get the most recently created models:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  "https://api.replicate.com/v1/models?sort_by=model_created_at&sort_direction=desc"\n```\n\nAvailable sorting options:\n- `model_created_at`: Sort by when the model was first created\n- `latest_version_created_at`: Sort by when the model\'s latest version was created (default)\n\nSort direction can be `asc` (ascending) or `desc` (descending, default).\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sort_by: v.optional(
        v.optional(
          v.picklist(['model_created_at', 'latest_version_created_at']),
          'latest_version_created_at',
        ),
      ),
      sort_direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
    }),
  )
  .output(SchemasPaginatedModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModels = os
  .route({
    method: 'POST',
    path: '/models',
    summary: 'Create a model',
    description:
      'Create a model.\n\nExample cURL request:\n\n```console\ncurl -s -X POST \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{"owner": "alice", "name": "hot-dog-detector", "description": "Detect hot dogs in images", "visibility": "public", "hardware": "cpu"}\' \\\n  https://api.replicate.com/v1/models\n```\n\nThe response will be a model object in the following format:\n\n```json\n{\n  "url": "https://replicate.com/alice/hot-dog-detector",\n  "owner": "alice",\n  "name": "hot-dog-detector",\n  "description": "Detect hot dogs in images",\n  "visibility": "public",\n  "github_url": null,\n  "paper_url": null,\n  "license_url": null,\n  "run_count": 0,\n  "cover_image_url": null,\n  "default_example": null,\n  "latest_version": null,\n}\n```\n\nNote that there is a limit of 1,000 models per account. For most purposes, we recommend using a single model and pushing new [versions](https://replicate.com/docs/how-does-replicate-work#versions) of the model as you make changes to it.\n',
    successStatus: 201,
    successDescription: 'Success',
  })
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
      license_url: v.optional(v.pipe(v.string(), v.description("A URL for the model's license."))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelOwnerModelName = os
  .route({
    method: 'GET',
    path: '/models/{model_owner}/{model_name}',
    summary: 'Get a model',
    description:
      'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world\n```\n\nThe response will be a model object in the following format:\n\n```json\n{\n  "url": "https://replicate.com/replicate/hello-world",\n  "owner": "replicate",\n  "name": "hello-world",\n  "description": "A tiny model that says hello",\n  "visibility": "public",\n  "github_url": "https://github.com/replicate/cog-examples",\n  "paper_url": null,\n  "license_url": null,\n  "run_count": 5681081,\n  "cover_image_url": "...",\n  "default_example": {...},\n  "latest_version": {...},\n}\n```\n\nThe model object includes the [input and output schema](https://replicate.com/docs/reference/openapi#model-schemas) for the latest version of the model.\n\nHere\'s an example showing how to fetch the model with cURL and display its input schema with [jq](https://stedolan.github.io/jq/):\n\n```console\ncurl -s \\\n    -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n    https://api.replicate.com/v1/models/replicate/hello-world \\\n    | jq ".latest_version.openapi_schema.components.schemas.Input"\n```\n\nThis will return the following JSON object:\n\n```json\n{\n  "type": "object",\n  "title": "Input",\n  "required": [\n    "text"\n  ],\n  "properties": {\n    "text": {\n      "type": "string",\n      "title": "Text",\n      "x-order": 0,\n      "description": "Text to prefix with \'hello \'"\n    }\n  }\n}\n``` \n\nThe `cover_image_url` string is an HTTPS URL for an image file. This can be:\n\n- An image uploaded by the model author.\n- The output file of the example prediction, if the model author has not set a cover image.\n- The input file of the example prediction, if the model author has not set a cover image and the example prediction has no output file.\n- A generic fallback image.\n\nThe `default_example` object is a [prediction](#predictions.get) created with this model.\n\nThe `latest_version` object is the model\'s most recently pushed [version](#models.versions.get).\n',
    successDescription: 'Success',
  })
  .input(v.object({ model_owner: v.string(), model_name: v.string() }))
  .output(SchemasModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModelsModelOwnerModelName = os
  .route({
    method: 'DELETE',
    path: '/models/{model_owner}/{model_name}',
    summary: 'Delete a model',
    description:
      'Delete a model\n\nModel deletion has some restrictions:\n\n- You can only delete models you own.\n- You can only delete private models.\n- You can only delete models that have no versions associated with them. Currently you\'ll need to [delete the model\'s versions](#models.versions.delete) before you can delete the model itself.\n\nExample cURL request:\n\n```command\ncurl -s -X DELETE \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world\n```\n\nThe response will be an empty 204, indicating the model has been deleted.\n',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ model_owner: v.string(), model_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsModelOwnerModelName = os
  .route({
    method: 'PATCH',
    path: '/models/{model_owner}/{model_name}',
    summary: 'Update metadata for a model',
    description:
      'Update select properties of an existing model.\n\nYou can update the following properties:\n\n  - `description` - Model description\n  - `readme` - Model README content\n  - `github_url` - GitHub repository URL\n  - `paper_url` - Research paper URL\n  - `weights_url` - Model weights URL\n  - `license_url` - License URL\n\nExample cURL request:\n\n```console\ncurl -X PATCH \\\n  https://api.replicate.com/v1/models/your-username/your-model-name \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "description": "Detect hot dogs in images",\n    "readme": "# Hot Dog Detector\\n\\n🌭 Ketchup, mustard, and onions...",\n    "github_url": "https://github.com/alice/hot-dog-detector",\n    "paper_url": "https://arxiv.org/abs/2504.17639",\n    "weights_url": "https://huggingface.co/alice/hot-dog-detector",\n    "license_url": "https://choosealicense.com/licenses/mit/"\n  }\'\n```\n\nThe response will be the updated model object with all of its properties.\n',
    successDescription: 'Success',
  })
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
      license_url: v.optional(v.pipe(v.string(), v.description("A URL for the model's license."))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelOwnerModelNameExamples = os
  .route({
    method: 'GET',
    path: '/models/{model_owner}/{model_name}/examples',
    summary: 'List examples for a model',
    description:
      'List [example predictions](https://replicate.com/docs/topics/models/publish-a-model#what-are-examples) made using the model.\nThese are predictions that were saved by the model author as illustrative examples of the model\'s capabilities.\n\nIf you want all the examples for a model, use this operation.\n\nIf you just want the model\'s default example, you can use the [`models.get`](#models.get) operation instead, which includes a `default_example` object.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/examples\n```\n\nThe response will be a pagination object containing a list of example predictions:\n\n```json\n{\n  "next": "https://api.replicate.com/v1/models/replicate/hello-world/examples?cursor=...",\n  "previous": "https://api.replicate.com/v1/models/replicate/hello-world/examples?cursor=...",\n  "results": [...]\n}\n```\n\nEach item in the `results` list is a [prediction object](#predictions.get).\n',
    successDescription: 'Success',
  })
  .input(v.object({ model_owner: v.string(), model_name: v.string() }))
  .output(SchemasPaginatedPredictionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModelsModelOwnerModelNamePredictions = os
  .route({
    method: 'POST',
    path: '/models/{model_owner}/{model_name}/predictions',
    summary: 'Create a prediction using an official model',
    description:
      'Create a prediction using an [official model](https://replicate.com/changelog/2025-01-29-official-models).\n\nIf you\'re _not_ running an official model, use the [`predictions.create`](#predictions.create) operation instead.\n\nExample cURL request:\n\n```console\ncurl -s -X POST -H \'Prefer: wait\' \\\n  -d \'{"input": {"prompt": "Write a short poem about the weather."}}\' \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H \'Content-Type: application/json\' \\\n  https://api.replicate.com/v1/models/meta/meta-llama-3-70b-instruct/predictions\n```\n\nThe request will wait up to 60 seconds for the model to run. If this time is exceeded the prediction will be returned in a `"starting"` state and need to be retrieved using the `predictions.get` endpoint.\n\nFor a complete overview of the `deployments.predictions.create` API check out our documentation on [creating a prediction](https://replicate.com/docs/topics/predictions/create-a-prediction) which covers a variety of use cases.\n',
    successStatus: 201,
    successDescription:
      'Prediction has been created. If the `Prefer: wait` header is provided it will contain the final output.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelOwnerModelNameReadme = os
  .route({
    method: 'GET',
    path: '/models/{model_owner}/{model_name}/readme',
    summary: "Get a model's README",
    description:
      'Get the README content for a model.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/readme\n```\n\nThe response will be the README content as plain text in Markdown format:\n\n```\n# Hello World Model\n\nThis is an example model that...\n```\n',
    successDescription: 'Success',
  })
  .input(v.object({ model_owner: v.string(), model_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelOwnerModelNameVersions = os
  .route({
    method: 'GET',
    path: '/models/{model_owner}/{model_name}/versions',
    summary: 'List model versions',
    description:
      'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/versions\n```\n\nThe response will be a JSON array of model version objects, sorted with the most recent version first:\n\n```json\n{\n  "next": null,\n  "previous": null,\n  "results": [\n    {\n      "id": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n      "created_at": "2022-04-26T19:29:04.418669Z",\n      "cog_version": "0.3.0",\n      "openapi_schema": {...}\n    }\n  ]\n}\n```\n',
    successDescription: 'Success',
  })
  .input(v.object({ model_owner: v.string(), model_name: v.string() }))
  .output(SchemasPaginatedVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelOwnerModelNameVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/models/{model_owner}/{model_name}/versions/{version_id}',
    summary: 'Get a model version',
    description:
      'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/versions/5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa\n```\n\nThe response will be the version object:\n\n```json\n{\n  "id": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "created_at": "2022-04-26T19:29:04.418669Z",\n  "cog_version": "0.3.0",\n  "openapi_schema": {...}\n}\n```\n\nEvery model describes its inputs and outputs with [OpenAPI Schema Objects](https://spec.openapis.org/oas/latest.html#schemaObject) in the `openapi_schema` property.\n\nThe `openapi_schema.components.schemas.Input` property for the [replicate/hello-world](https://replicate.com/replicate/hello-world) model looks like this:\n\n```json\n{\n  "type": "object",\n  "title": "Input",\n  "required": [\n    "text"\n  ],\n  "properties": {\n    "text": {\n      "x-order": 0,\n      "type": "string",\n      "title": "Text",\n      "description": "Text to prefix with \'hello \'"\n    }\n  }\n}\n```\n\nThe `openapi_schema.components.schemas.Output` property for the [replicate/hello-world](https://replicate.com/replicate/hello-world) model looks like this:\n\n```json\n{\n  "type": "string",\n  "title": "Output"\n}\n```\n\nFor more details, see the docs on [Cog\'s supported input and output types](https://github.com/replicate/cog/blob/75b7802219e7cd4cee845e34c4c22139558615d4/docs/python.md#input-and-output-types)\n',
    successDescription: 'Success',
  })
  .input(v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }))
  .output(SchemasVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModelsModelOwnerModelNameVersionsVersionId = os
  .route({
    method: 'DELETE',
    path: '/models/{model_owner}/{model_name}/versions/{version_id}',
    summary: 'Delete a model version',
    description:
      'Delete a model version and all associated predictions, including all output files.\n\nModel version deletion has some restrictions:\n\n- You can only delete versions from models you own.\n- You can only delete versions from private models.\n- You cannot delete a version if someone other than you has run predictions with it.\n- You cannot delete a version if it is being used as the base model for a fine tune/training.\n- You cannot delete a version if it has an associated deployment.\n- You cannot delete a version if another model version is overridden to use it.\n\nExample cURL request:\n\n```command\ncurl -s -X DELETE \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/versions/5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa\n```\n\nThe response will be an empty 202, indicating the deletion request has been accepted. It might take a few minutes to be processed.\n',
    successStatus: 202,
    successDescription:
      'Deletion request has been accepted. It might take a few minutes to be processed.',
  })
  .input(v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModelsModelOwnerModelNameVersionsVersionIdTrainings = os
  .route({
    method: 'POST',
    path: '/models/{model_owner}/{model_name}/versions/{version_id}/trainings',
    summary: 'Create a training',
    description:
      'Start a new training of the model version you specify.\n\nExample request body:\n\n```json\n{\n  "destination": "{new_owner}/{new_name}",\n  "input": {\n    "train_data": "https://example.com/my-input-images.zip",\n  },\n  "webhook": "https://example.com/my-webhook",\n}\n```\n\nExample cURL request:\n\n```console\ncurl -s -X POST \\\n  -d \'{"destination": "{new_owner}/{new_name}", "input": {"input_images": "https://example.com/my-input-images.zip"}}\' \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H \'Content-Type: application/json\' \\\n  https://api.replicate.com/v1/models/stability-ai/sdxl/versions/da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf/trainings\n```\n\nThe response will be the training object:\n\n```json\n{\n  "id": "zz4ibbonubfz7carwiefibzgga",\n  "model": "stability-ai/sdxl",\n  "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n  "input": {\n    "input_images": "https://example.com/my-input-images.zip"\n  },\n  "logs": "",\n  "error": null,\n  "status": "starting",\n  "created_at": "2023-09-08T16:32:56.990893084Z",\n  "urls": {\n    "web": "https://replicate.com/p/zz4ibbonubfz7carwiefibzgga",\n     "get": "https://api.replicate.com/v1/predictions/zz4ibbonubfz7carwiefibzgga",\n     "cancel": "https://api.replicate.com/v1/predictions/zz4ibbonubfz7carwiefibzgga/cancel"\n  }\n}\n```\n\nAs models can take several minutes or more to train, the result will not be available immediately. To get the final result of the training you should either provide a `webhook` HTTPS URL for us to call when the results are ready, or poll the [get a training](#trainings.get) endpoint until it has finished.\n\nWhen a training completes, it creates a new [version](https://replicate.com/docs/how-does-replicate-work#terminology) of the model at the specified destination.\n\nTo find some models to train on, check out the [trainable language models collection](https://replicate.com/collections/trainable-language-models).\n',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
