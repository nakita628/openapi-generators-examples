import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentContactsForStudentResponseSchema,
  StudentResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const studentsRouter = t.router({
  getStudents: t.procedure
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
    .output(StudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsId: t.procedure
    .input(v.object({ id: v.string(), include: v.optional(v.string()) }))
    .output(StudentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdContacts: t.procedure
    .input(v.object({ id: v.string(), limit: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(StudentContactsForStudentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdDistrict: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdSchool: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdSections: t.procedure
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
  getStudentsIdTeachers: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
      }),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
