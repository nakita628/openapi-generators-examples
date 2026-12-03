import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccessibilityRequestSchema,
  AlarmVolumeRequestSchema,
  CheckReadyStatusRequestSchema,
  DeleteAlarmsandTimersRequestSchema,
  Example13Schema,
  Example17Schema,
  Example18Schema,
  Example19Schema,
  GetcurrentstateSchema,
  GetcurrentvaluesSchema,
  GetvolumeSchema,
  NightModesettingsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const assistantRouter = t.router({
  postAssistantA11yMode: t.procedure
    .input(Schema.toStandardSchemaV1(AccessibilityRequestSchema))
    .output(Schema.toStandardSchemaV1(GetcurrentvaluesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssistantAlarms: t.procedure.output(Schema.toStandardSchemaV1(Example18Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAssistantAlarmsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAlarmsandTimersRequestSchema))
    .output(Schema.toStandardSchemaV1(Example19Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistantAlarmsVolume: t.procedure
    .input(Schema.toStandardSchemaV1(AlarmVolumeRequestSchema))
    .output(Schema.toStandardSchemaV1(GetvolumeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistantCheckReadyStatus: t.procedure
    .input(Schema.toStandardSchemaV1(CheckReadyStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(Example13Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistantNotifications: t.procedure
    .output(Schema.toStandardSchemaV1(GetcurrentstateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistantSetNightModeParams: t.procedure
    .input(Schema.toStandardSchemaV1(NightModesettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(Example17Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
