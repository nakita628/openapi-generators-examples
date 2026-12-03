import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sectionsRouter = t.router({
  getSections: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        where: z.string().exactOptional(),
      }),
    )
    .output(SectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdDistrict: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdSchool: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdStudents: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
      }),
    )
    .output(StudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdTeacher: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TeacherResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdTeachers: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
      }),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
