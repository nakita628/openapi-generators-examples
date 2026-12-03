import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DistrictAdminsResponseSchema,
  DistrictResponseSchema,
  DistrictStatusResponsesSchema,
  DistrictsResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const districtsRouter = t.router({
  getDistricts: t.procedure.output(DistrictsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDistrictsId: t.procedure
    .input(z.object({ id: z.string(), include: z.string().exactOptional() }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdAdmins: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DistrictAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdSchools: t.procedure
    .input(
      z.object({
        id: z.string(),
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
  getDistrictsIdSections: t.procedure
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
  getDistrictsIdStatus: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DistrictStatusResponsesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdStudents: t.procedure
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
  getDistrictsIdTeachers: t.procedure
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
