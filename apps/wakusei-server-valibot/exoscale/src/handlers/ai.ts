import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateAiApiKeyRequestSchema,
  CreateAiApiKeyResponseSchema,
  CreateDeploymentRequestSchema,
  CreateModelRequestSchema,
  GetAiApiKeyResponseSchema,
  GetDeploymentLogsResponseSchema,
  GetDeploymentResponseSchema,
  GetInferenceEngineHelpResponseSchema,
  GetModelResponseSchema,
  InferenceEngineVersionSchema,
  ListAiApiKeysResponseSchema,
  ListAiInstanceTypesResponseSchema,
  ListDeploymentsResponseSchema,
  ListModelsResponseSchema,
  OperationSchema,
  OrgConsumptionQuotaResponseSchema,
  RevealAiApiKeyResponseSchema,
  RevealDeploymentApiKeyResponseSchema,
  RotateAiApiKeyResponseSchema,
  UpdateAiApiKeyResponseSchema,
} from '../components'

export const getAiHelpInferenceEngineParameters = os
  .route({
    method: 'GET',
    path: '/ai/help/inference-engine-parameters',
    tags: ['deployment'],
    summary: 'Get inference-engine Help',
    description:
      'Get list of allowed inference engine parameters with their descriptions and allowed values',
  })
  .input(v.object({ version: v.optional(v.string()) }))
  .output(GetInferenceEngineHelpResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiModel = os
  .route({
    method: 'GET',
    path: '/ai/model',
    tags: ['model'],
    summary: 'List Models',
    description: 'List Models',
  })
  .output(ListModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiModel = os
  .route({
    method: 'POST',
    path: '/ai/model',
    tags: ['model'],
    summary: 'Create Model',
    description:
      'Model files will be downloaded from Huggingface.\n\nName must be the exact name of the model on huggingface (ex: openai/gpt-oss-120b or ggml-org/gpt-oss-120b-GGUF).\n\nIf the model is under a license then you must provide a Huggingface access token for an account that signed the license agreement',
  })
  .input(CreateModelRequestSchema)
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiDeploymentIdScale = os
  .route({
    method: 'POST',
    path: '/ai/deployment/{id}/scale',
    tags: ['deployment'],
    summary: 'Scale Deployment',
    description: 'Scale Deployment',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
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
        v.description('Number of replicas (>=0)'),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiDeployment = os
  .route({
    method: 'GET',
    path: '/ai/deployment',
    tags: ['deployment'],
    summary: 'List Deployments',
    description: 'List Deployments',
  })
  .input(v.object({ visibility: v.optional(v.string()) }))
  .output(ListDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiDeployment = os
  .route({
    method: 'POST',
    path: '/ai/deployment',
    tags: ['deployment'],
    summary: 'Create Deployment',
    description: 'Deploy a model on an inference server',
  })
  .input(CreateDeploymentRequestSchema)
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiApiKeyId = os
  .route({
    method: 'GET',
    path: '/ai/api-key/{id}',
    tags: ['ai-api-key'],
    summary: '[BETA] Get AI API Key',
    description: 'Get AI API key metadata',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(GetAiApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAiApiKeyId = os
  .route({
    method: 'DELETE',
    path: '/ai/api-key/{id}',
    tags: ['ai-api-key'],
    summary: '[BETA] Delete AI API Key',
    description: 'Delete AI API key',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAiApiKeyId = os
  .route({
    method: 'PATCH',
    path: '/ai/api-key/{id}',
    tags: ['ai-api-key'],
    summary: '[BETA] Update AI API Key',
    description: 'Update AI API key name and/or scope',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/),
            v.minCodePoints(1),
            v.maxCodePoints(50),
          ),
          v.description('Human-readable name for the AI API key'),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
        ),
      ),
    }),
  )
  .output(UpdateAiApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiApiKeyIdRotate = os
  .route({
    method: 'POST',
    path: '/ai/api-key/{id}/rotate',
    tags: ['ai-api-key'],
    summary: '[BETA] Rotate AI API Key',
    description: 'Rotate AI API key value',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(RotateAiApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiDeploymentId = os
  .route({
    method: 'GET',
    path: '/ai/deployment/{id}',
    tags: ['deployment'],
    summary: 'Get Deployment',
    description: 'Get Deployment details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(GetDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAiDeploymentId = os
  .route({
    method: 'DELETE',
    path: '/ai/deployment/{id}',
    tags: ['deployment'],
    summary: 'Delete Deployment',
    description: 'Delete Deployment',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAiDeploymentId = os
  .route({
    method: 'PATCH',
    path: '/ai/deployment/{id}',
    tags: ['deployment'],
    summary: 'Update Deployment',
    description: 'Update AI deployment',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'inference-engine-version': v.optional(InferenceEngineVersionSchema),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Deployment name')),
      ),
      'inference-engine-parameters': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Optional extra inference engine server CLI args'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiInstanceType = os
  .route({
    method: 'GET',
    path: '/ai/instance-type',
    tags: ['deployment'],
    summary: 'List Instance Types',
    description:
      'List available instance types with authorization status based on GPU availability',
  })
  .output(ListAiInstanceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiModelId = os
  .route({
    method: 'GET',
    path: '/ai/model/{id}',
    tags: ['model'],
    summary: 'Get Model',
    description: 'Get Model details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(GetModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAiModelId = os
  .route({
    method: 'DELETE',
    path: '/ai/model/{id}',
    tags: ['model'],
    summary: 'Delete Model',
    description: 'Delete Model',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiApiKeyIdReveal = os
  .route({
    method: 'GET',
    path: '/ai/api-key/{id}/reveal',
    tags: ['ai-api-key'],
    summary: '[BETA] Reveal AI API Key',
    description: 'Reveal AI API key plaintext value',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(RevealAiApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiApiKey = os
  .route({
    method: 'GET',
    path: '/ai/api-key',
    tags: ['ai-api-key'],
    summary: '[BETA] List AI API Keys',
    description: 'List AI API keys for an organization',
  })
  .output(ListAiApiKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiApiKey = os
  .route({
    method: 'POST',
    path: '/ai/api-key',
    tags: ['ai-api-key'],
    summary: '[BETA] Create AI API Key',
    description: 'Create a new AI API key',
  })
  .input(CreateAiApiKeyRequestSchema)
  .output(CreateAiApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiQuota = os
  .route({
    method: 'GET',
    path: '/ai/quota',
    tags: ['ai-api-key'],
    summary: '[BETA] Get Organization Consumption Quota',
    description:
      'Get per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
  })
  .output(OrgConsumptionQuotaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiDeploymentIdApiKey = os
  .route({
    method: 'GET',
    path: '/ai/deployment/{id}/api-key',
    tags: ['deployment'],
    summary: 'Reveal Deployment API Key',
    description: 'Get Deployment API Key',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(RevealDeploymentApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiDeploymentIdLogs = os
  .route({
    method: 'GET',
    path: '/ai/deployment/{id}/logs',
    tags: ['deployment'],
    summary: 'Get Deployment Logs',
    description:
      'Return logs for the vLLM deployment (deploy/<release-name>--deployment-vllm). Optional ?stream=true to request streaming (may not be supported).',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      stream: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tail: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(GetDeploymentLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
