import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CollectionResponsePipelineNoPagingSchema,
  CollectionResponsePipelineStageNoPagingSchema,
  CollectionResponsePublicAuditInfoNoPagingSchema,
  PipelineSchema,
  PipelineStageInputSchema,
  PipelineStageSchema,
} from './components'

export const contract = {
  getCrmPipelines202609ObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/pipelines/2026-09/{objectType}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(z.object({ objectType: z.string().meta({ examples: [null] }) }))
    .output(CollectionResponsePipelineNoPagingSchema),
  postCrmPipelines202609ObjectType: oc
    .route({
      method: 'POST',
      path: '/crm/pipelines/2026-09/{objectType}',
      tags: ['Basic'],
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        displayOrder: z
          .int32()
          .meta({
            description:
              'The order for displaying this pipeline. If two pipelines have a matching `displayOrder`, they will be sorted alphabetically by label.',
            examples: [null],
          }),
        label: z
          .string()
          .meta({
            description: "A unique label used to organize pipelines in HubSpot's UI",
            examples: [null],
          }),
        pipelineId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        stages: z
          .array(PipelineStageInputSchema)
          .meta({
            description: 'Pipeline stage inputs used to create the new or replacement pipeline.',
            examples: [null],
          }),
      }),
    )
    .output(PipelineSchema),
  getCrmPipelines202609ObjectTypePipelineId: oc
    .route({
      method: 'GET',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PipelineSchema),
  putCrmPipelines202609ObjectTypePipelineId: oc
    .route({
      method: 'PUT',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        validateDealStageUsagesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        validateReferencesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        displayOrder: z.int32().meta({ examples: [null] }),
        label: z.string().meta({ examples: [null] }),
        stages: z.array(PipelineStageInputSchema).meta({ examples: [null] }),
      }),
    )
    .output(PipelineSchema),
  deleteCrmPipelines202609ObjectTypePipelineId: oc
    .route({
      method: 'DELETE',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
      tags: ['Basic'],
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        validateDealStageUsagesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        validateReferencesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
  patchCrmPipelines202609ObjectTypePipelineId: oc
    .route({
      method: 'PATCH',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        validateDealStageUsagesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        validateReferencesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              "Whether the pipeline is archived. This property should only be provided when restoring an archived pipeline. If it's provided in any other call, the request will fail and a `400 Bad Request` will be returned.",
            examples: [null],
          })
          .exactOptional(),
        displayOrder: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        label: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PipelineSchema),
  getCrmPipelines202609ObjectTypePipelineIdAudit: oc
    .route({
      method: 'GET',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/audit',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePublicAuditInfoNoPagingSchema),
  getCrmPipelines202609ObjectTypePipelineIdStages: oc
    .route({
      method: 'GET',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePipelineStageNoPagingSchema),
  postCrmPipelines202609ObjectTypePipelineIdStages: oc
    .route({
      method: 'POST',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages',
      tags: ['Basic'],
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        displayOrder: z.int32().meta({ examples: [null] }),
        label: z.string().meta({ examples: [null] }),
        metadata: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({
            description:
              'A JSON object containing properties that are not present on all object pipelines.\n\nFor `deals` pipelines, the `probability` field is required (`{ "probability": 0.5 }`), and represents the likelihood a deal will close. Possible values are between 0.0 and 1.0 in increments of 0.1.\n\nFor `tickets` pipelines, the `ticketState` field is optional (`{ "ticketState": "OPEN" }`), and represents whether the ticket remains open or has been closed by a member of your Support team. Possible values are `OPEN` or `CLOSED`.',
            examples: [null],
          }),
        stageId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PipelineStageSchema),
  getCrmPipelines202609ObjectTypePipelineIdStagesStageId: oc
    .route({
      method: 'GET',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PipelineStageSchema),
  putCrmPipelines202609ObjectTypePipelineIdStagesStageId: oc
    .route({
      method: 'PUT',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
        displayOrder: z.int32().meta({ examples: [null] }),
        label: z.string().meta({ examples: [null] }),
        metadata: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({ examples: [null] }),
      }),
    )
    .output(PipelineStageSchema),
  deleteCrmPipelines202609ObjectTypePipelineIdStagesStageId: oc
    .route({
      method: 'DELETE',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
      tags: ['Basic'],
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
      }),
    ),
  patchCrmPipelines202609ObjectTypePipelineIdStagesStageId: oc
    .route({
      method: 'PATCH',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ description: 'Whether the pipeline is archived.', examples: [null] })
          .exactOptional(),
        displayOrder: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              "A label used to organize pipeline stages in HubSpot's UI. Each pipeline stage's label must be unique within that pipeline.",
            examples: [null],
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({ examples: [null] }),
      }),
    )
    .output(PipelineStageSchema),
  getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit: oc
    .route({
      method: 'GET',
      path: '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}/audit',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePublicAuditInfoNoPagingSchema),
}
