import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ objectType: type('string') }))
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
    type({
      objectType: type('string'),
      displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The order for displaying this pipeline. If two pipelines have a matching `displayOrder`, they will be sorted alphabetically by label.',
      ),
      label: type('string').describe("A unique label used to organize pipelines in HubSpot's UI"),
      'pipelineId?': type('string'),
      stages: type(PipelineStageInputSchema)
        .array()
        .describe('Pipeline stage inputs used to create the new or replacement pipeline.'),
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
  .input(type({ objectType: type('string'), pipelineId: type('string') }))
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
    type({
      objectType: type('string'),
      pipelineId: type('string'),
      'validateDealStageUsagesBeforeDelete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'validateReferencesBeforeDelete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      label: type('string'),
      stages: type(PipelineStageInputSchema).array(),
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
    type({
      objectType: type('string'),
      pipelineId: type('string'),
      'validateDealStageUsagesBeforeDelete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'validateReferencesBeforeDelete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      objectType: type('string'),
      pipelineId: type('string'),
      'validateDealStageUsagesBeforeDelete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'validateReferencesBeforeDelete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'archived?': type('boolean').describe(
        "Whether the pipeline is archived. This property should only be provided when restoring an archived pipeline. If it's provided in any other call, the request will fail and a `400 Bad Request` will be returned.",
      ),
      'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'label?': type('string'),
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
  .input(type({ objectType: type('string'), pipelineId: type('string') }))
  .output(CollectionResponsePublicAuditInfoNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelines202609ObjectTypePipelineIdStages = os
  .route({
    method: 'GET',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(type({ objectType: type('string'), pipelineId: type('string') }))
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
    type({
      objectType: type('string'),
      pipelineId: type('string'),
      displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      label: type('string'),
      metadata: type({ '[string]': 'string' }).describe(
        'A JSON object containing properties that are not present on all object pipelines.\n\nFor `deals` pipelines, the `probability` field is required (`{ "probability": 0.5 }`), and represents the likelihood a deal will close. Possible values are between 0.0 and 1.0 in increments of 0.1.\n\nFor `tickets` pipelines, the `ticketState` field is optional (`{ "ticketState": "OPEN" }`), and represents whether the ticket remains open or has been closed by a member of your Support team. Possible values are `OPEN` or `CLOSED`.',
      ),
      'stageId?': type('string'),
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
  .input(type({ objectType: type('string'), pipelineId: type('string'), stageId: type('string') }))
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
    type({
      objectType: type('string'),
      pipelineId: type('string'),
      stageId: type('string'),
      displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      label: type('string'),
      metadata: type({ '[string]': 'string' }),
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
  .input(type({ objectType: type('string'), pipelineId: type('string'), stageId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmPipelines202609ObjectTypePipelineIdStagesStageId = os
  .route({
    method: 'PATCH',
    path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      pipelineId: type('string'),
      stageId: type('string'),
      'archived?': type('boolean').describe('Whether the pipeline is archived.'),
      'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'label?': type('string').describe(
        "A label used to organize pipeline stages in HubSpot's UI. Each pipeline stage's label must be unique within that pipeline.",
      ),
      metadata: type({ '[string]': 'string' }),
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
    type({
      objectType: type('string'),
      pipelineId: type('string').and(/.+/),
      stageId: type('string'),
    }),
  )
  .output(CollectionResponsePublicAuditInfoNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
