import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const courseMappingsRouter = t.router({
  getCourseMappings: t.procedure.output(z.record(z.string(), z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCourseMappingsExternalcourseExternalCourseId: t.procedure
    .input(z.object({ externalCourseId: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCourseMappingsOfferingId: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCourseMappingsOfferingIdExternalCourseId: t.procedure
    .input(z.object({ offeringId: z.string(), externalCourseId: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCourseMappingsOfferingIdExternalCourseId: t.procedure
    .input(z.object({ offeringId: z.string(), externalCourseId: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
