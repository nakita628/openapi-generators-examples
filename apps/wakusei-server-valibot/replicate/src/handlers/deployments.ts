import { os } from '@orpc/server'
import * as v from 'valibot'
import { SchemasDeploymentResponseSchema, SchemasPredictionResponseSchema } from '../components'

export const getDeployments = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeployments = os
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
        v.description('The full name of the model that you want to deploy e.g. stability-ai/sdxl.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the deployment.')),
      version: v.pipe(
        v.string(),
        v.description('The 64-character string ID of the model version that you want to deploy.'),
      ),
    }),
  )
  .output(SchemasDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentsDeploymentOwnerDeploymentName = os
  .route({
    method: 'GET',
    path: '/deployments/{deployment_owner}/{deployment_name}',
    summary: 'Get a deployment',
    description:
      'Get information about a deployment by name including the current release.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments/replicate/my-app-image-generator\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 1,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 1,\n      "max_instances": 5\n    }\n  }\n}\n```\n',
    successDescription: 'Success',
  })
  .input(v.object({ deployment_owner: v.string(), deployment_name: v.string() }))
  .output(SchemasDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeploymentsDeploymentOwnerDeploymentName = os
  .route({
    method: 'DELETE',
    path: '/deployments/{deployment_owner}/{deployment_name}',
    summary: 'Delete a deployment',
    description:
      'Delete a deployment\n\nDeployment deletion has some restrictions:\n\n- You can only delete deployments that have been offline and unused for at least 15 minutes.\n\nExample cURL request:\n\n```command\ncurl -s -X DELETE \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator\n```\n\nThe response will be an empty 204, indicating the deployment has been deleted.\n',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ deployment_owner: v.string(), deployment_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeploymentsDeploymentOwnerDeploymentName = os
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
  .output(SchemasDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentsDeploymentOwnerDeploymentNamePredictions = os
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
  .output(SchemasPredictionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
