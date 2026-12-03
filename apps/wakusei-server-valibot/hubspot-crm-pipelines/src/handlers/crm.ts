import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionResponsePipelineNoPagingSchema,
  CollectionResponsePipelineStageNoPagingSchema,
  CollectionResponsePublicAuditInfoNoPagingSchema,
  PipelineSchema,
  PipelineStageInputSchema,
  PipelineStageSchema,
} from '../components'

export const getCrmPipelines202609ObjectType = os
  .route({
    method: 'GET',
    path: '/crm/pipelines/2026-09/{objectType}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(CollectionResponsePipelineNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmPipelines202609ObjectType = os
  .route({
    method: 'POST',
    path: '/crm/pipelines/2026-09/{objectType}',
    tags: ['Basic'],
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The order for displaying this pipeline. If two pipelines have a matching `displayOrder`, they will be sorted alphabetically by label.',
        ),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description("A unique label used to organize pipelines in HubSpot's UI"),
        v.metadata({ examples: [null] }),
      ),
      pipelineId: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      stages: v.pipe(
        v.array(PipelineStageInputSchema),
        v.description('Pipeline stage inputs used to create the new or replacement pipeline.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelines202609ObjectTypePipelineId = os
  .route({
    method: 'GET',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(PipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmPipelines202609ObjectTypePipelineId = os
  .route({
    method: 'PUT',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      validateDealStageUsagesBeforeDelete: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      validateReferencesBeforeDelete: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(v.string(), v.metadata({ examples: [null] })),
      stages: v.pipe(v.array(PipelineStageInputSchema), v.metadata({ examples: [null] })),
    }),
  )
  .output(PipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmPipelines202609ObjectTypePipelineId = os
  .route({
    method: 'DELETE',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
    tags: ['Basic'],
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      validateDealStageUsagesBeforeDelete: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      validateReferencesBeforeDelete: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmPipelines202609ObjectTypePipelineId = os
  .route({
    method: 'PATCH',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      validateDealStageUsagesBeforeDelete: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      validateReferencesBeforeDelete: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether the pipeline is archived. This property should only be provided when restoring an archived pipeline. If it's provided in any other call, the request will fail and a `400 Bad Request` will be returned.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      displayOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(PipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelines202609ObjectTypePipelineIdAudit = os
  .route({
    method: 'GET',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/audit',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(CollectionResponsePublicAuditInfoNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelines202609ObjectTypePipelineIdStages = os
  .route({
    method: 'GET',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(CollectionResponsePipelineStageNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmPipelines202609ObjectTypePipelineIdStages = os
  .route({
    method: 'POST',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages',
    tags: ['Basic'],
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(v.string(), v.metadata({ examples: [null] })),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A JSON object containing properties that are not present on all object pipelines.\n\nFor `deals` pipelines, the `probability` field is required (`{ "probability": 0.5 }`), and represents the likelihood a deal will close. Possible values are between 0.0 and 1.0 in increments of 0.1.\n\nFor `tickets` pipelines, the `ticketState` field is optional (`{ "ticketState": "OPEN" }`), and represents whether the ticket remains open or has been closed by a member of your Support team. Possible values are `OPEN` or `CLOSED`.',
        ),
        v.metadata({ examples: [null] }),
      ),
      stageId: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(PipelineStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelines202609ObjectTypePipelineIdStagesStageId = os
  .route({
    method: 'GET',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(PipelineStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmPipelines202609ObjectTypePipelineIdStagesStageId = os
  .route({
    method: 'PUT',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(v.string(), v.metadata({ examples: [null] })),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PipelineStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmPipelines202609ObjectTypePipelineIdStagesStageId = os
  .route({
    method: 'DELETE',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    tags: ['Basic'],
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmPipelines202609ObjectTypePipelineIdStagesStageId = os
  .route({
    method: 'PATCH',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the pipeline is archived.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      displayOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A label used to organize pipeline stages in HubSpot's UI. Each pipeline stage's label must be unique within that pipeline.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PipelineStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit = os
  .route({
    method: 'GET',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}/audit',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      pipelineId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(CollectionResponsePublicAuditInfoNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
