import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(AppEventOccurrenceSchema)
    .output(AppEventOccurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegratorsTimeline202609EventsBatch: t.procedure
    .input(BatchInputAppEventOccurrenceSchema)
    .output(BatchResponseAppEventOccurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegratorsTimeline202609TypesProjects: t.procedure
    .input(ExternalAppEventResolutionRequestSchema)
    .output(AppEventResolutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
