import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  SchemasCollectionResponseSchema,
  SchemasDeploymentResponseSchema,
  SchemasFileResponseSchema,
  SchemasModelResponseSchema,
  SchemasPaginatedCollectionResponseSchema,
  SchemasPaginatedModelResponseSchema,
  SchemasPaginatedPredictionResponseSchema,
  SchemasPaginatedVersionResponseSchema,
  SchemasPredictionResponseSchema,
  SchemasSearchResponseSchema,
  SchemasTrainingResponseSchema,
  SchemasVersionPredictionRequestSchema,
  SchemasVersionResponseSchema,
} from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      summary: 'Get the authenticated account',
      description:
        'Returns information about the user or organization associated with the provided API token.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/account\n```\n\nThe response will be a JSON object describing the account:\n\n```json\n{\n  "type": "organization",\n  "username": "acme",\n  "name": "Acme Corp, Inc.",\n  "github_url": "https://github.com/acme",\n}\n```\n',
      successDescription: 'Success',
    })
    .output(
      v.object({
        avatar_url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.description('The avatar URL for the account.')),
        ),
        github_url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.description('The GitHub URL of the account.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the account.'))),
        type: v.pipe(
          v.picklist(['organization', 'user']),
          v.description('The account type. Can be a user or an organization.'),
        ),
        username: v.pipe(v.string(), v.description('The username of the account.')),
      }),
    ),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      summary: 'List collections of models',
      description:
        'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/collections\n```\n\nThe response will be a paginated JSON list of collection objects:\n\n```json\n{\n  "next": "null",\n  "previous": null,\n  "results": [\n    {\n      "name": "Super resolution",\n      "slug": "super-resolution",\n      "description": "Upscaling models that create high-quality images from low-quality images."\n    }\n  ]\n}\n```\n',
      successDescription: 'Success',
    })
    .output(SchemasPaginatedCollectionResponseSchema),
  getCollectionsCollectionSlug: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_slug}',
      summary: 'Get a collection of models',
      description:
        'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/collections/super-resolution\n```\n\nThe response will be a collection object with a nested list of the models in that collection:\n\n```json\n{\n  "name": "Super resolution",\n  "slug": "super-resolution",\n  "description": "Upscaling models that create high-quality images from low-quality images.",\n  "full_description": "## Overview\\n\\nThese models generate high-quality images from low-quality images. Many of these models are based on **advanced upscaling techniques**.\\n\\n### Key Features\\n\\n- Enhance image resolution\\n- Restore fine details\\n- Improve overall image quality",\n  "models": [...]\n}\n```\n',
      successDescription: 'Success',
    })
    .input(v.object({ collection_slug: v.string() }))
    .output(SchemasCollectionResponseSchema),
  getDeployments: oc
    .route({
      method: 'GET',
      path: '/deployments',
      summary: 'List deployments',
      description:
        'Get a list of deployments associated with the current account, including the latest release configuration for each deployment.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments\n```\n\nThe response will be a paginated JSON array of deployment objects, sorted with the most recent deployment first:\n\n```json\n{\n  "next": "http://api.replicate.com/v1/deployments?cursor=cD0yMDIzLTA2LTA2KzIzJTNBNDAlM0EwOC45NjMwMDAlMkIwMCUzQTAw",\n  "previous": null,\n  "results": [\n    {\n      "owner": "replicate",\n      "name": "my-app-image-generator",\n      "current_release": {\n        "number": 1,\n        "model": "stability-ai/sdxl",\n        "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n        "created_at": "2024-02-15T16:32:57.018467Z",\n        "created_by": {\n          "type": "organization",\n          "username": "acme",\n          "name": "Acme Corp, Inc.",\n          "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n          "github_url": "https://github.com/acme"\n        },\n        "configuration": {\n          "hardware": "gpu-t4",\n          "min_instances": 1,\n          "max_instances": 5\n        }\n      }\n    }\n  ]\n}\n```\n',
      successDescription: 'Success',
    })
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
    ),
  postDeployments: oc
    .route({
      method: 'POST',
      path: '/deployments',
      summary: 'Create a deployment',
      description:
        'Create a new deployment:\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -X POST \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n        "name": "my-app-image-generator",\n        "model": "stability-ai/sdxl",\n        "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n        "hardware": "gpu-t4",\n        "min_instances": 0,\n        "max_instances": 3\n      }\' \\\n  https://api.replicate.com/v1/deployments\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 1,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 1,\n      "max_instances": 5\n    }\n  }\n}\n```\n',
      successDescription: 'Success',
    })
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
    .output(SchemasDeploymentResponseSchema),
  getDeploymentsDeploymentOwnerDeploymentName: oc
    .route({
      method: 'GET',
      path: '/deployments/{deployment_owner}/{deployment_name}',
      summary: 'Get a deployment',
      description:
        'Get information about a deployment by name including the current release.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments/replicate/my-app-image-generator\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 1,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 1,\n      "max_instances": 5\n    }\n  }\n}\n```\n',
      successDescription: 'Success',
    })
    .input(v.object({ deployment_owner: v.string(), deployment_name: v.string() }))
    .output(SchemasDeploymentResponseSchema),
  deleteDeploymentsDeploymentOwnerDeploymentName: oc
    .route({
      method: 'DELETE',
      path: '/deployments/{deployment_owner}/{deployment_name}',
      summary: 'Delete a deployment',
      description:
        'Delete a deployment\n\nDeployment deletion has some restrictions:\n\n- You can only delete deployments that have been offline and unused for at least 15 minutes.\n\nExample cURL request:\n\n```command\ncurl -s -X DELETE \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator\n```\n\nThe response will be an empty 204, indicating the deployment has been deleted.\n',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ deployment_owner: v.string(), deployment_name: v.string() })),
  patchDeploymentsDeploymentOwnerDeploymentName: oc
    .route({
      method: 'PATCH',
      path: '/deployments/{deployment_owner}/{deployment_name}',
      summary: 'Update a deployment',
      description:
        'Update properties of an existing deployment, including hardware, min/max instances, and the deployment\'s underlying model [version](https://replicate.com/docs/how-does-replicate-work#versions).\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -X PATCH \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"min_instances": 3, "max_instances": 10}\' \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 2,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 3,\n      "max_instances": 10\n    }\n  }\n}\n```\n\nUpdating any deployment properties will increment the `number` field of the `current_release`.\n',
      successDescription: 'Success',
    })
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
    .output(SchemasDeploymentResponseSchema),
  postDeploymentsDeploymentOwnerDeploymentNamePredictions: oc
    .route({
      method: 'POST',
      path: '/deployments/{deployment_owner}/{deployment_name}/predictions',
      summary: 'Create a prediction using a deployment',
      description:
        'Create a prediction for the deployment and inputs you provide.\n\nExample cURL request:\n\n```console\ncurl -s -X POST -H \'Prefer: wait\' \\\n  -d \'{"input": {"prompt": "A photo of a bear riding a bicycle over the moon"}}\' \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H \'Content-Type: application/json\' \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator/predictions\n```\n\nThe request will wait up to 60 seconds for the model to run. If this time is exceeded the prediction will be returned in a `"starting"` state and need to be retrieved using the `predictions.get` endpoint.\n\nFor a complete overview of the `deployments.predictions.create` API check out our documentation on [creating a prediction](https://replicate.com/docs/topics/predictions/create-a-prediction) which covers a variety of use cases.\n',
      successStatus: 201,
      successDescription:
        'Prediction has been created. If the `Prefer: wait` header is provided it will contain the final output.',
    })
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
    .output(SchemasPredictionResponseSchema),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      summary: 'List files',
      description:
        'Get a paginated list of all files created by the user or organization associated with the provided API token.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files\n```\n\nThe response will be a paginated JSON array of file objects, sorted with the most recent file first.\n',
      successDescription: 'Success',
    })
    .output(
      v.partial(
        v.object({
          next: v.nullable(v.pipe(v.string(), v.url())),
          previous: v.nullable(v.pipe(v.string(), v.url())),
          results: v.array(SchemasFileResponseSchema),
        }),
      ),
    ),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      summary: 'Create a file',
      description:
        "Create a file by uploading its content and optional metadata.\n\nExample cURL request:\n\n```console\ncurl -X POST https://api.replicate.com/v1/files \\\n  -H \"Authorization: Token $REPLICATE_API_TOKEN\" \\\n  -H 'Content-Type: multipart/form-data' \\\n  -F 'content=@/path/to/archive.zip;type=application/zip;filename=example.zip' \\\n  -F 'metadata={\"customer_reference_id\": 123};type=application/json'\n```\n\nThe request must include:\n- `content`: The file content (required)\n- `type`: The content / MIME type for the file (defaults to `application/octet-stream`)\n- `filename`: The filename (required, ≤ 255 bytes, valid UTF-8)\n- `metadata`: User-provided metadata associated with the file (defaults to `{}`, must be valid JSON)\n",
      successStatus: 201,
      successDescription: 'File has been created',
    })
    .output(SchemasFileResponseSchema),
  getFilesFileId: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}',
      summary: 'Get a file',
      description:
        'Get the details of a file.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o\n```\n',
      successDescription: 'Success',
    })
    .input(v.object({ file_id: v.string() }))
    .output(SchemasFileResponseSchema),
  deleteFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}',
      summary: 'Delete a file',
      description:
        'Delete a file. Once a file has been deleted, subsequent requests to the file resource return 404 Not found.\n\nExample cURL request:\n\n```console\ncurl -X DELETE \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o\n```\n',
      successStatus: 204,
      successDescription: 'File has been deleted',
    })
    .input(v.object({ file_id: v.string() })),
  getFilesFileIdDownload: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/download',
      summary: 'Download a file',
      description:
        'Download a file by providing the file owner, access expiry, and a valid signature.\n\nExample cURL request:\n\n```console\ncurl -X GET "https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o/download?expiry=1708515345&owner=mattt&signature=zuoghqlrcnw8YHywkpaXQlHsVhWen%2FDZ4aal76dLiOo%3D"\n```\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        file_id: v.string(),
        owner: v.string(),
        expiry: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    ),
  getHardware: oc
    .route({
      method: 'GET',
      path: '/hardware',
      summary: 'List available hardware for models',
      description:
        'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/hardware\n```\n\nThe response will be a JSON array of hardware objects:\n\n```json\n[\n    {"name": "CPU", "sku": "cpu"},\n    {"name": "Nvidia T4 GPU", "sku": "gpu-t4"},\n    {"name": "Nvidia A40 GPU", "sku": "gpu-a40-small"},\n    {"name": "Nvidia A40 (Large) GPU", "sku": "gpu-a40-large"},\n]\n```\n',
      successDescription: 'Success',
    })
    .output(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the hardware.')),
            sku: v.pipe(v.string(), v.description('The SKU of the hardware.')),
          }),
        ),
      ),
    ),
  getModels: oc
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
    .output(SchemasPaginatedModelResponseSchema),
  postModels: oc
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
    .output(SchemasModelResponseSchema),
  getModelsModelOwnerModelName: oc
    .route({
      method: 'GET',
      path: '/models/{model_owner}/{model_name}',
      summary: 'Get a model',
      description:
        'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world\n```\n\nThe response will be a model object in the following format:\n\n```json\n{\n  "url": "https://replicate.com/replicate/hello-world",\n  "owner": "replicate",\n  "name": "hello-world",\n  "description": "A tiny model that says hello",\n  "visibility": "public",\n  "github_url": "https://github.com/replicate/cog-examples",\n  "paper_url": null,\n  "license_url": null,\n  "run_count": 5681081,\n  "cover_image_url": "...",\n  "default_example": {...},\n  "latest_version": {...},\n}\n```\n\nThe model object includes the [input and output schema](https://replicate.com/docs/reference/openapi#model-schemas) for the latest version of the model.\n\nHere\'s an example showing how to fetch the model with cURL and display its input schema with [jq](https://stedolan.github.io/jq/):\n\n```console\ncurl -s \\\n    -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n    https://api.replicate.com/v1/models/replicate/hello-world \\\n    | jq ".latest_version.openapi_schema.components.schemas.Input"\n```\n\nThis will return the following JSON object:\n\n```json\n{\n  "type": "object",\n  "title": "Input",\n  "required": [\n    "text"\n  ],\n  "properties": {\n    "text": {\n      "type": "string",\n      "title": "Text",\n      "x-order": 0,\n      "description": "Text to prefix with \'hello \'"\n    }\n  }\n}\n``` \n\nThe `cover_image_url` string is an HTTPS URL for an image file. This can be:\n\n- An image uploaded by the model author.\n- The output file of the example prediction, if the model author has not set a cover image.\n- The input file of the example prediction, if the model author has not set a cover image and the example prediction has no output file.\n- A generic fallback image.\n\nThe `default_example` object is a [prediction](#predictions.get) created with this model.\n\nThe `latest_version` object is the model\'s most recently pushed [version](#models.versions.get).\n',
      successDescription: 'Success',
    })
    .input(v.object({ model_owner: v.string(), model_name: v.string() }))
    .output(SchemasModelResponseSchema),
  deleteModelsModelOwnerModelName: oc
    .route({
      method: 'DELETE',
      path: '/models/{model_owner}/{model_name}',
      summary: 'Delete a model',
      description:
        'Delete a model\n\nModel deletion has some restrictions:\n\n- You can only delete models you own.\n- You can only delete private models.\n- You can only delete models that have no versions associated with them. Currently you\'ll need to [delete the model\'s versions](#models.versions.delete) before you can delete the model itself.\n\nExample cURL request:\n\n```command\ncurl -s -X DELETE \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world\n```\n\nThe response will be an empty 204, indicating the model has been deleted.\n',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ model_owner: v.string(), model_name: v.string() })),
  patchModelsModelOwnerModelName: oc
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
    .output(SchemasModelResponseSchema),
  getModelsModelOwnerModelNameExamples: oc
    .route({
      method: 'GET',
      path: '/models/{model_owner}/{model_name}/examples',
      summary: 'List examples for a model',
      description:
        'List [example predictions](https://replicate.com/docs/topics/models/publish-a-model#what-are-examples) made using the model.\nThese are predictions that were saved by the model author as illustrative examples of the model\'s capabilities.\n\nIf you want all the examples for a model, use this operation.\n\nIf you just want the model\'s default example, you can use the [`models.get`](#models.get) operation instead, which includes a `default_example` object.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/examples\n```\n\nThe response will be a pagination object containing a list of example predictions:\n\n```json\n{\n  "next": "https://api.replicate.com/v1/models/replicate/hello-world/examples?cursor=...",\n  "previous": "https://api.replicate.com/v1/models/replicate/hello-world/examples?cursor=...",\n  "results": [...]\n}\n```\n\nEach item in the `results` list is a [prediction object](#predictions.get).\n',
      successDescription: 'Success',
    })
    .input(v.object({ model_owner: v.string(), model_name: v.string() }))
    .output(SchemasPaginatedPredictionResponseSchema),
  postModelsModelOwnerModelNamePredictions: oc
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
    .output(SchemasPredictionResponseSchema),
  getModelsModelOwnerModelNameReadme: oc
    .route({
      method: 'GET',
      path: '/models/{model_owner}/{model_name}/readme',
      summary: "Get a model's README",
      description:
        'Get the README content for a model.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/readme\n```\n\nThe response will be the README content as plain text in Markdown format:\n\n```\n# Hello World Model\n\nThis is an example model that...\n```\n',
      successDescription: 'Success',
    })
    .input(v.object({ model_owner: v.string(), model_name: v.string() })),
  getModelsModelOwnerModelNameVersions: oc
    .route({
      method: 'GET',
      path: '/models/{model_owner}/{model_name}/versions',
      summary: 'List model versions',
      description:
        'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/versions\n```\n\nThe response will be a JSON array of model version objects, sorted with the most recent version first:\n\n```json\n{\n  "next": null,\n  "previous": null,\n  "results": [\n    {\n      "id": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n      "created_at": "2022-04-26T19:29:04.418669Z",\n      "cog_version": "0.3.0",\n      "openapi_schema": {...}\n    }\n  ]\n}\n```\n',
      successDescription: 'Success',
    })
    .input(v.object({ model_owner: v.string(), model_name: v.string() }))
    .output(SchemasPaginatedVersionResponseSchema),
  getModelsModelOwnerModelNameVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/models/{model_owner}/{model_name}/versions/{version_id}',
      summary: 'Get a model version',
      description:
        'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/models/replicate/hello-world/versions/5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa\n```\n\nThe response will be the version object:\n\n```json\n{\n  "id": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "created_at": "2022-04-26T19:29:04.418669Z",\n  "cog_version": "0.3.0",\n  "openapi_schema": {...}\n}\n```\n\nEvery model describes its inputs and outputs with [OpenAPI Schema Objects](https://spec.openapis.org/oas/latest.html#schemaObject) in the `openapi_schema` property.\n\nThe `openapi_schema.components.schemas.Input` property for the [replicate/hello-world](https://replicate.com/replicate/hello-world) model looks like this:\n\n```json\n{\n  "type": "object",\n  "title": "Input",\n  "required": [\n    "text"\n  ],\n  "properties": {\n    "text": {\n      "x-order": 0,\n      "type": "string",\n      "title": "Text",\n      "description": "Text to prefix with \'hello \'"\n    }\n  }\n}\n```\n\nThe `openapi_schema.components.schemas.Output` property for the [replicate/hello-world](https://replicate.com/replicate/hello-world) model looks like this:\n\n```json\n{\n  "type": "string",\n  "title": "Output"\n}\n```\n\nFor more details, see the docs on [Cog\'s supported input and output types](https://github.com/replicate/cog/blob/75b7802219e7cd4cee845e34c4c22139558615d4/docs/python.md#input-and-output-types)\n',
      successDescription: 'Success',
    })
    .input(v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }))
    .output(SchemasVersionResponseSchema),
  deleteModelsModelOwnerModelNameVersionsVersionId: oc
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
    .input(v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() })),
  postModelsModelOwnerModelNameVersionsVersionIdTrainings: oc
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
    .output(SchemasTrainingResponseSchema),
  getPredictions: oc
    .route({
      method: 'GET',
      path: '/predictions',
      summary: 'List predictions',
      description:
        'Get a paginated list of all predictions created by the user or organization associated with the provided API token.\n\nThis will include predictions created from the API and the website. It will return 100 records per page.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/predictions\n```\n\nThe response will be a paginated JSON array of prediction objects, sorted with the most recent prediction first:\n\n```json\n{\n  "next": null,\n  "previous": null,\n  "results": [\n    {\n      "completed_at": "2023-09-08T16:19:34.791859Z",\n      "created_at": "2023-09-08T16:19:34.907244Z",\n      "data_removed": false,\n      "error": null,\n      "id": "gm3qorzdhgbfurvjtvhg6dckhu",\n      "input": {\n        "text": "Alice"\n      },\n      "metrics": {\n        "predict_time": 0.012683\n      },\n      "output": "hello Alice",\n      "started_at": "2023-09-08T16:19:34.779176Z",\n      "source": "api",\n      "status": "succeeded",\n      "urls": {\n        "web": "https://replicate.com/p/gm3qorzdhgbfurvjtvhg6dckhu",\n        "get": "https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu",\n        "cancel": "https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu/cancel"\n      },\n      "model": "replicate/hello-world",\n      "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n    }\n  ]\n}\n```\n\n`id` will be the unique ID of the prediction.\n\n`source` will indicate how the prediction was created. Possible values are `web` or `api`.\n\n`status` will be the status of the prediction. Refer to [get a single prediction](#predictions.get) for possible values.\n\n`urls` will be a convenience object that can be used to construct new API requests for the given prediction. If the requested model version supports streaming, this will have a `stream` entry with an HTTPS URL that you can use to construct an [`EventSource`](https://developer.mozilla.org/en-US/docs/Web/API/EventSource).\n\n`model` will be the model identifier string in the format of `{model_owner}/{model_name}`.\n\n`version` will be the unique ID of model version used to create the prediction.\n\n`data_removed` will be `true` if the input and output data has been deleted.\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        created_after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
          ),
        ),
        created_before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-02-01T00:00:00Z'] }),
          ),
        ),
        source: v.optional(v.literal('web')),
      }),
    )
    .output(
      v.partial(
        v.object({
          next: v.nullable(v.pipe(v.string(), v.url())),
          previous: v.nullable(v.pipe(v.string(), v.url())),
          results: v.array(SchemasPredictionResponseSchema),
        }),
      ),
    ),
  postPredictions: oc
    .route({
      method: 'POST',
      path: '/predictions',
      summary: 'Create a prediction',
      description:
        'Create a prediction for the model version and inputs you provide.\n\nExample cURL request:\n\n```console\ncurl -s -X POST -H \'Prefer: wait\' \\\n  -d \'{"version": "replicate/hello-world:5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa", "input": {"text": "Alice"}}\' \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H \'Content-Type: application/json\' \\\n  https://api.replicate.com/v1/predictions\n```\n\nThe request will wait up to 60 seconds for the model to run. If this time is exceeded the prediction will be returned in a `"starting"` state and need to be retrieved using the `predictions.get` endpoint.\n\nFor a complete overview of the `predictions.create` API check out our documentation on [creating a prediction](https://replicate.com/docs/topics/predictions/create-a-prediction) which covers a variety of use cases.\n',
      successStatus: 201,
      successDescription:
        'Prediction has been created. If the `Prefer: wait` header is provided it will contain the final output.',
    })
    .input(SchemasVersionPredictionRequestSchema)
    .output(SchemasPredictionResponseSchema),
  getPredictionsPredictionId: oc
    .route({
      method: 'GET',
      path: '/predictions/{prediction_id}',
      summary: 'Get a prediction',
      description:
        'Get the current state of a prediction.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu\n```\n\nThe response will be the prediction object:\n\n```json\n{\n  "id": "gm3qorzdhgbfurvjtvhg6dckhu",\n  "model": "replicate/hello-world",\n  "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "input": {\n    "text": "Alice"\n  },\n  "logs": "",\n  "output": "hello Alice",\n  "error": null,\n  "status": "succeeded",\n  "created_at": "2023-09-08T16:19:34.765994Z",\n  "source": "api",\n  "data_removed": false,\n  "started_at": "2023-09-08T16:19:34.779176Z",\n  "completed_at": "2023-09-08T16:19:34.791859Z",\n  "metrics": {\n    "predict_time": 0.012683\n  },\n  "urls": {\n    "web": "https://replicate.com/p/gm3qorzdhgbfurvjtvhg6dckhu",\n    "get": "https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu",\n    "cancel": "https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu/cancel"\n  }\n}\n```\n\n`source` will indicate how the prediction was created. Possible values are `web` or `api`.\n\n`status` will be one of:\n\n- `starting`: the prediction is starting up. If this status lasts longer than a few seconds, then it\'s typically because a new worker is being started to run the prediction.\n- `processing`: the `predict()` method of the model is currently running.\n- `succeeded`: the prediction completed successfully.\n- `failed`: the prediction encountered an error during processing.\n- `canceled`: the prediction was canceled by its creator.\n\nIn the case of success, `output` will be an object containing the output of the model. Any files will be represented as HTTPS URLs. You\'ll need to pass the `Authorization` header to request them.\n\nIn the case of failure, `error` will contain the error encountered during the prediction.\n\nTerminated predictions (with a status of `succeeded`, `failed`, or `canceled`) will include a `metrics` object with a `predict_time` property showing the amount of CPU or GPU time, in seconds, that the prediction used while running. It won\'t include time waiting for the prediction to start. The `metrics` object will also include a `total_time` property showing the total time, in seconds, that the prediction took to complete.\n\nAll input parameters, output values, and logs are automatically removed after an hour, by default, for predictions created through the API.\n\nYou must save a copy of any data or files in the output if you\'d like to continue using them. The `output` key will still be present, but it\'s value will be `null` after the output has been removed.\n\nOutput files are served by `replicate.delivery` and its subdomains. If you use an allow list of external domains for your assets, add `replicate.delivery` and `*.replicate.delivery` to it.\n',
      successDescription: 'Success',
    })
    .input(v.object({ prediction_id: v.string() }))
    .output(SchemasPredictionResponseSchema),
  postPredictionsPredictionIdCancel: oc
    .route({
      method: 'POST',
      path: '/predictions/{prediction_id}/cancel',
      summary: 'Cancel a prediction',
      description:
        'Cancel a prediction that is currently running.\n\nExample cURL request that creates a prediction and then cancels it:\n\n```console\n# First, create a prediction\nPREDICTION_ID=$(curl -s -X POST \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "input": {\n      "prompt": "a video that may take a while to generate"\n    }\n  }\' \\\n  https://api.replicate.com/v1/models/minimax/video-01/predictions | jq -r \'.id\')\n\n# Echo the prediction ID\necho "Created prediction with ID: $PREDICTION_ID"\n\n# Cancel the prediction\ncurl -s -X POST \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/predictions/$PREDICTION_ID/cancel\n```\n',
      successDescription: 'Success',
    })
    .input(v.object({ prediction_id: v.string() }))
    .output(SchemasPredictionResponseSchema),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      summary: 'Search models, collections, and docs (beta)',
      description:
        'Search for public models, collections, and docs using a text query.\n\nFor models, the response includes all model data, plus a new `metadata` object with the following fields:\n\n- `generated_description`: A longer and more detailed AI-generated description of the model\n- `tags`: An array of tags for the model\n- `score`: A score for the model\'s relevance to the search query\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  "https://api.replicate.com/v1/search?query=nano+banana"\n```\n\nNote: This search API is currently in beta and may change in future versions.\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['nano banana'] })),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.metadata({ examples: [10], default: 20 }),
          ),
        ),
      }),
    )
    .output(SchemasSearchResponseSchema),
  getTrainings: oc
    .route({
      method: 'GET',
      path: '/trainings',
      summary: 'List trainings',
      description:
        'Get a paginated list of all trainings created by the user or organization associated with the provided API token.\n\nThis will include trainings created from the API and the website. It will return 100 records per page.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/trainings\n```\n\nThe response will be a paginated JSON array of training objects, sorted with the most recent training first:\n\n```json\n{\n  "next": null,\n  "previous": null,\n  "results": [\n    {\n      "completed_at": "2023-09-08T16:41:19.826523Z",\n      "created_at": "2023-09-08T16:32:57.018467Z",\n      "error": null,\n      "id": "zz4ibbonubfz7carwiefibzgga",\n      "input": {\n        "input_images": "https://example.com/my-input-images.zip"\n      },\n      "metrics": {\n        "predict_time": 502.713876\n      },\n      "output": {\n        "version": "...",\n        "weights": "..."\n      },\n      "started_at": "2023-09-08T16:32:57.112647Z",\n      "source": "api",\n      "status": "succeeded",\n      "urls": {\n        "web": "https://replicate.com/p/zz4ibbonubfz7carwiefibzgga",\n        "get": "https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga",\n        "cancel": "https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga/cancel"\n      },\n      "model": "stability-ai/sdxl",\n      "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    }\n  ]\n}\n```\n\n`id` will be the unique ID of the training.\n\n`source` will indicate how the training was created. Possible values are `web` or `api`.\n\n`status` will be the status of the training. Refer to [get a single training](#trainings.get) for possible values.\n\n`urls` will be a convenience object that can be used to construct new API requests for the given training.\n\n`version` will be the unique ID of model version used to create the training.\n',
      successDescription: 'Success',
    })
    .output(
      v.partial(
        v.object({
          next: v.pipe(v.nullable(v.string()), v.description('URL to the next page of results')),
          previous: v.pipe(
            v.nullable(v.string()),
            v.description('URL to the previous page of results'),
          ),
          results: v.array(SchemasTrainingResponseSchema),
        }),
      ),
    ),
  getTrainingsTrainingId: oc
    .route({
      method: 'GET',
      path: '/trainings/{training_id}',
      summary: 'Get a training',
      description:
        'Get the current state of a training.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga\n```\n\nThe response will be the training object:\n\n```json\n{\n  "completed_at": "2023-09-08T16:41:19.826523Z",\n  "created_at": "2023-09-08T16:32:57.018467Z",\n  "error": null,\n  "id": "zz4ibbonubfz7carwiefibzgga",\n  "input": {\n    "input_images": "https://example.com/my-input-images.zip"\n  },\n  "logs": "...",\n  "metrics": {\n    "predict_time": 502.713876\n  },\n  "output": {\n    "version": "...",\n    "weights": "..."\n  },\n  "started_at": "2023-09-08T16:32:57.112647Z",\n  "status": "succeeded",\n  "urls": {\n    "web": "https://replicate.com/p/zz4ibbonubfz7carwiefibzgga",\n    "get": "https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga",\n    "cancel": "https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga/cancel"\n  },\n  "model": "stability-ai/sdxl",\n  "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n}\n```\n\n`status` will be one of:\n\n- `starting`: the training is starting up. If this status lasts longer than a few seconds, then it\'s typically because a new worker is being started to run the training.\n- `processing`: the `train()` method of the model is currently running.\n- `succeeded`: the training completed successfully.\n- `failed`: the training encountered an error during processing.\n- `canceled`: the training was canceled by its creator.\n\nIn the case of success, `output` will be an object containing the output of the model. Any files will be represented as HTTPS URLs. You\'ll need to pass the `Authorization` header to request them.\n\nIn the case of failure, `error` will contain the error encountered during the training.\n\nTerminated trainings (with a status of `succeeded`, `failed`, or `canceled`) will include a `metrics` object with a `predict_time` property showing the amount of CPU or GPU time, in seconds, that the training used while running. It won\'t include time waiting for the training to start. The `metrics` object will also include a `total_time` property showing the total time, in seconds, that the training took to complete.\n',
      successDescription: 'Success',
    })
    .input(v.object({ training_id: v.string() }))
    .output(SchemasTrainingResponseSchema),
  postTrainingsTrainingIdCancel: oc
    .route({
      method: 'POST',
      path: '/trainings/{training_id}/cancel',
      summary: 'Cancel a training',
      successDescription: 'Success',
    })
    .input(v.object({ training_id: v.string() }))
    .output(SchemasTrainingResponseSchema),
  getWebhooksDefaultSecret: oc
    .route({
      method: 'GET',
      path: '/webhooks/default/secret',
      summary: 'Get the signing secret for the default webhook',
      description:
        'Get the signing secret for the default webhook endpoint. This is used to verify that webhook requests are coming from Replicate.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/webhooks/default/secret\n```\n\nThe response will be a JSON object with a `key` property:\n\n```json\n{\n  "key": "..."\n}\n```\n',
      successDescription: 'Success',
    })
    .output(v.partial(v.object({ key: v.pipe(v.string(), v.description('The signing secret.')) }))),
}
