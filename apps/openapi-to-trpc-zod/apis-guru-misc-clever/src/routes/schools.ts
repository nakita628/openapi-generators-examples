import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const schoolsRouter = t.router({
  getSchools: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        where: z.string().exactOptional(),
      }),
    )
    .output(SchoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdDistrict: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdSections: t.procedure
    .input(
      z.object({
        id: z.string(),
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
  getSchoolsIdStudents: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        where: z.string().exactOptional(),
      }),
    )
    .output(StudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdTeachers: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        where: z.string().exactOptional(),
      }),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
