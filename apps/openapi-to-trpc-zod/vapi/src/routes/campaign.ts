import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CampaignPaginatedResponseSchema,
  CampaignSchema,
  CreateCampaignDTOSchema,
  DialPlanEntrySchema,
  SchedulePlanSchema,
} from '../components'

const t = initTRPC.create()

export const campaignRouter = t.router({
  getCampaign: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        status: z
          .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
          .exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaign: t.procedure
    .input(CreateCampaignDTOSchema)
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
