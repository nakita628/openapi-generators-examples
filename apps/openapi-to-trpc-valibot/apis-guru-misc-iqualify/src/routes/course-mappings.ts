import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const courseMappingsRouter = t.router({
  getCourseMappings: t.procedure.output(v.record(v.string(), v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCourseMappingsExternalcourseExternalCourseId: t.procedure
    .input(v.object({ externalCourseId: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCourseMappingsOfferingId: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCourseMappingsOfferingIdExternalCourseId: t.procedure
    .input(v.object({ offeringId: v.string(), externalCourseId: v.string() }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCourseMappingsOfferingIdExternalCourseId: t.procedure
    .input(v.object({ offeringId: v.string(), externalCourseId: v.string() }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
