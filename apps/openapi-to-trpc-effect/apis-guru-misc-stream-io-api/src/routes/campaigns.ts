import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCampaignRequestSchema,
  CreateCampaignResponseSchema,
  DeleteCampaignResponseSchema,
  QueryCampaignsResponseSchema,
  ResumeCampaignResponseSchema,
  ScheduleCampaignRequestSchema,
  ScheduleCampaignResponseSchema,
  StopCampaignResponseSchema,
  TestCampaignRequestSchema,
  TestCampaignResponseSchema,
  UpdateCampaignRequestSchema,
  UpdateCampaignResponseSchema,
} from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .output(Schema.toStandardSchemaV1(QueryCampaignsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsId: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsId: t.procedure
    .output(Schema.toStandardSchemaV1(DeleteCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsIdResume: t.procedure
    .output(Schema.toStandardSchemaV1(ResumeCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsIdSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(ScheduleCampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(ScheduleCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsIdStop: t.procedure
    .output(Schema.toStandardSchemaV1(StopCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdTest: t.procedure
    .input(Schema.toStandardSchemaV1(TestCampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(TestCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
