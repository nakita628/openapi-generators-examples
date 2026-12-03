import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DistrictResponseSchema,
  GradeLevelsResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const teachersRouter = t.router({
  getTeachers: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          starting_after: v.string(),
          ending_before: v.string(),
          where: v.string(),
        }),
      ),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersId: t.procedure
    .input(v.object({ id: v.string(), include: v.optional(v.string()) }))
    .output(TeacherResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdDistrict: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdGradeLevels: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GradeLevelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdSchool: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdSections: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
      }),
    )
    .output(SectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdStudents: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
      }),
    )
    .output(StudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
