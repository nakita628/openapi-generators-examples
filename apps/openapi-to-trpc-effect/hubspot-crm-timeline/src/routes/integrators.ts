import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AppEventOccurrenceSchema,
  AppEventResolutionResponseSchema,
  BatchInputAppEventOccurrenceSchema,
  BatchResponseAppEventOccurrenceSchema,
  ExternalAppEventResolutionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const integratorsRouter = t.router({
  postIntegratorsTimeline202609Events: t.procedure
    .input(Schema.toStandardSchemaV1(AppEventOccurrenceSchema))
    .output(Schema.toStandardSchemaV1(AppEventOccurrenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegratorsTimeline202609EventsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputAppEventOccurrenceSchema))
    .output(Schema.toStandardSchemaV1(BatchResponseAppEventOccurrenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegratorsTimeline202609TypesProjects: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalAppEventResolutionRequestSchema))
    .output(Schema.toStandardSchemaV1(AppEventResolutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
