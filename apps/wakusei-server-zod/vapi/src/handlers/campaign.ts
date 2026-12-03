import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CampaignPaginatedResponseSchema,
  CampaignSchema,
  CreateCampaignDTOSchema,
  DialPlanEntrySchema,
  SchedulePlanSchema,
} from '../components'

export const getCampaign = os
  .route({ method: 'GET', path: '/campaign', tags: ['Campaigns'], summary: 'List Campaigns' })
  .input(
    z.object({
      id: z.string().exactOptional(),
      status: z
        .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
        .exactOptional(),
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
  .output(CampaignPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaign = os
  .route({
    method: 'POST',
    path: '/campaign',
    tags: ['Campaigns'],
    summary: 'Create Campaign',
    successStatus: 201,
  })
  .input(CreateCampaignDTOSchema)
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCampaignId = os
  .route({ method: 'GET', path: '/campaign/{id}', tags: ['Campaigns'], summary: 'Get Campaign' })
  .input(z.object({ id: z.uuid() }))
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCampaignId = os
  .route({
    method: 'DELETE',
    path: '/campaign/{id}',
    tags: ['Campaigns'],
    summary: 'Delete Campaign',
  })
  .input(z.object({ id: z.uuid() }))
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCampaignId = os
  .route({
    method: 'PATCH',
    path: '/campaign/{id}',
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
