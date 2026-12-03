import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CampaignContactPaginatedResponseSchema,
  CampaignSchema,
  CampaignSummaryPaginatedResponseSchema,
  CampaignSummarySchema,
  CreateCampaignDTOSchema,
  CreateKnowledgeBaseV2DTOSchema,
  DialPlanEntrySchema,
  KnowledgeBaseV2FileSchema,
  KnowledgeBaseV2Schema,
  KnowledgeBaseV2WithFilesSchema,
  PhoneNumberPaginatedResponseSchema,
  SchedulePlanSchema,
} from '../components'

export const getV2Campaign = os
  .route({ method: 'GET', path: '/v2/campaign', tags: ['Campaigns'], summary: 'List Campaigns V2' })
  .input(
    z.object({
      id: z.string().exactOptional(),
      status: z
        .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
        .exactOptional(),
      includeCounters: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(CampaignSummaryPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Campaign = os
  .route({
    method: 'POST',
    path: '/v2/campaign',
    tags: ['Campaigns'],
    summary: 'Create Campaign V2',
    successStatus: 201,
  })
  .input(CreateCampaignDTOSchema)
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CampaignId = os
  .route({
    method: 'GET',
    path: '/v2/campaign/{id}',
    tags: ['Campaigns'],
    summary: 'Get Campaign V2',
  })
  .input(z.object({ id: z.uuid(), includeCounters: z.stringbool().exactOptional() }))
  .output(CampaignSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CampaignId = os
  .route({
    method: 'DELETE',
    path: '/v2/campaign/{id}',
    tags: ['Campaigns'],
    summary: 'Delete Campaign',
  })
  .input(z.object({ id: z.uuid() }))
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CampaignId = os
  .route({
    method: 'PATCH',
    path: '/v2/campaign/{id}',
    tags: ['Campaigns'],
    summary: 'Update Campaign',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .meta({
          description: 'This is the name of the campaign. This is just for your own reference.',
        })
        .exactOptional(),
      assistantId: z
        .string()
        .meta({
          description:
            'This is the assistant ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        })
        .exactOptional(),
      workflowId: z
        .string()
        .meta({
          description:
            'This is the workflow ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        })
        .exactOptional(),
      squadId: z
        .string()
        .meta({
          description:
            'This is the squad ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        })
        .exactOptional(),
      phoneNumberId: z
        .string()
        .meta({
          description:
            'This is the phone number ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.\nNote: `phoneNumberId` and `dialPlan` are mutually exclusive.',
        })
        .exactOptional(),
      dialPlan: z
        .array(DialPlanEntrySchema)
        .meta({
          description:
            'This is a list of dial entries, each specifying a phone number and the customers to call using that number. Can only be updated if campaign is not in progress or has ended. Note: phoneNumberId and dialPlan are mutually exclusive.',
        })
        .exactOptional(),
      schedulePlan: SchedulePlanSchema.meta({
        description:
          'This is the schedule plan for the campaign.\nCan only be updated if campaign is not in progress or has ended.',
      }).exactOptional(),
      status: z
        .enum(['ended', 'cancelled'])
        .meta({
          description:
            "Set to 'cancelled' to stop the campaign ('ended' is a V1 alias). Scheduled\ncalls are deleted; in-progress calls are allowed to finish.",
        })
        .exactOptional(),
    }),
  )
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CampaignIdContacts = os
  .route({
    method: 'GET',
    path: '/v2/campaign/{id}/contacts',
    tags: ['Campaigns'],
    summary: 'Get Campaign V2 Contacts',
  })
  .input(
    z.object({
      id: z.uuid(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'contact.pending',
              'contact.dispatched',
              'contact.completed',
              'contact.failed',
              'contact.skipped',
              'contact.predial-failed',
            ]),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(1000),
        )
        .exactOptional(),
      sortBy: z.enum(['position', 'status']).exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
    }),
  )
  .output(CampaignContactPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PhoneNumber = os
  .route({
    method: 'GET',
    path: '/v2/phone-number',
    tags: ['Phone Numbers'],
    summary: 'List Phone Numbers',
  })
  .input(
    z.object({
      search: z.string().max(100).exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(PhoneNumberPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2KnowledgeBase = os
  .route({
    method: 'GET',
    path: '/v2/knowledge-base',
    tags: ['Knowledge Bases V2'],
    summary: 'List Knowledge Bases V2',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(KnowledgeBaseV2Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2KnowledgeBase = os
  .route({
    method: 'POST',
    path: '/v2/knowledge-base',
    tags: ['Knowledge Bases V2'],
    summary: 'Create a Knowledge Base V2',
    successStatus: 201,
  })
  .input(CreateKnowledgeBaseV2DTOSchema)
  .output(KnowledgeBaseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2KnowledgeBaseIdFile = os
  .route({
    method: 'GET',
    path: '/v2/knowledge-base/{id}/file',
    tags: ['Knowledge Bases V2'],
    summary: 'List files in a Knowledge Base V2',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(KnowledgeBaseV2FileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2KnowledgeBaseIdFile = os
  .route({
    method: 'POST',
    path: '/v2/knowledge-base/{id}/file',
    tags: ['Knowledge Bases V2'],
    summary: 'Attach and ingest a file',
    successStatus: 201,
  })
  .input(z.object({ id: z.uuid(), fileId: z.string() }))
  .output(KnowledgeBaseV2FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2KnowledgeBaseIdFileFileId = os
  .route({
    method: 'DELETE',
    path: '/v2/knowledge-base/{id}/file/{fileId}',
    tags: ['Knowledge Bases V2'],
    summary: 'Detach a file',
  })
  .input(z.object({ id: z.uuid(), fileId: z.uuid() }))
  .output(KnowledgeBaseV2FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2KnowledgeBaseIdFileFileIdRetry = os
  .route({
    method: 'POST',
    path: '/v2/knowledge-base/{id}/file/{fileId}/retry',
    tags: ['Knowledge Bases V2'],
    summary: 'Retry indexing a failed file',
    successStatus: 201,
  })
  .input(z.object({ id: z.uuid(), fileId: z.uuid() }))
  .output(KnowledgeBaseV2FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2KnowledgeBaseId = os
  .route({
    method: 'GET',
    path: '/v2/knowledge-base/{id}',
    tags: ['Knowledge Bases V2'],
    summary: 'Get a Knowledge Base V2',
  })
  .input(z.object({ id: z.uuid() }))
  .output(KnowledgeBaseV2WithFilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2KnowledgeBaseId = os
  .route({
    method: 'DELETE',
    path: '/v2/knowledge-base/{id}',
    tags: ['Knowledge Bases V2'],
    summary: 'Delete a Knowledge Base V2',
  })
  .input(z.object({ id: z.uuid() }))
  .output(KnowledgeBaseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2KnowledgeBaseId = os
  .route({
    method: 'PATCH',
    path: '/v2/knowledge-base/{id}',
    tags: ['Knowledge Bases V2'],
    summary: 'Update a Knowledge Base V2',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z.string().min(1).max(80).exactOptional(),
      description: z.string().max(1000).nullable().exactOptional(),
    }),
  )
  .output(KnowledgeBaseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
