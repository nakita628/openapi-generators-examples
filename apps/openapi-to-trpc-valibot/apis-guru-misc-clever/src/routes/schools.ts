import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          starting_after: v.string(),
          ending_before: v.string(),
          where: v.string(),
        }),
      ),
    )
    .output(SchoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdDistrict: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdSections: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
        where: v.optional(v.string()),
      }),
    )
    .output(SectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdStudents: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
        where: v.optional(v.string()),
      }),
    )
    .output(StudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdTeachers: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
        where: v.optional(v.string()),
      }),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
