import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Campaign: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        status: z
          .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
          .exactOptional(),
        includeCounters: z.boolean().exactOptional(),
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
    .output(CampaignSummaryPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Campaign: t.procedure
    .input(CreateCampaignDTOSchema)
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CampaignId: t.procedure
    .input(z.object({ id: z.uuid(), includeCounters: z.boolean().exactOptional() }))
    .output(CampaignSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CampaignId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CampaignId: t.procedure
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
  getV2CampaignIdContacts: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        status: z
          .array(
            z.enum([
              'contact.pending',
              'contact.dispatched',
              'contact.completed',
              'contact.failed',
              'contact.skipped',
              'contact.predial-failed',
            ]),
          )
          .exactOptional(),
        limit: z.number().min(1).max(1000).exactOptional(),
        sortBy: z.enum(['position', 'status']).exactOptional(),
        page: z.number().min(1).exactOptional(),
      }),
    )
    .output(CampaignContactPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PhoneNumber: t.procedure
    .input(
      z.object({
        search: z.string().max(100).exactOptional(),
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
    .output(PhoneNumberPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2KnowledgeBase: t.procedure
    .input(z.object({ limit: z.number().min(0).max(1000).exactOptional() }))
    .output(z.array(KnowledgeBaseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2KnowledgeBase: t.procedure
    .input(CreateKnowledgeBaseV2DTOSchema)
    .output(KnowledgeBaseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2KnowledgeBaseIdFile: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(KnowledgeBaseV2FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2KnowledgeBaseIdFile: t.procedure
    .input(z.object({ id: z.uuid(), fileId: z.string() }))
    .output(KnowledgeBaseV2FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2KnowledgeBaseIdFileFileId: t.procedure
    .input(z.object({ id: z.uuid(), fileId: z.uuid() }))
    .output(KnowledgeBaseV2FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2KnowledgeBaseIdFileFileIdRetry: t.procedure
    .input(z.object({ id: z.uuid(), fileId: z.uuid() }))
    .output(KnowledgeBaseV2FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2KnowledgeBaseId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(KnowledgeBaseV2WithFilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2KnowledgeBaseId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(KnowledgeBaseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2KnowledgeBaseId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(80).exactOptional(),
        description: z.string().max(1000).nullable().exactOptional(),
      }),
    )
    .output(KnowledgeBaseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
