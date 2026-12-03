import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComparatorsSchema,
  DivisionGroupByPartyViewModelSchema,
  DivisionViewModelSchema,
  MemberVotingRecordViewModelSchema,
} from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataDivisionsGroupedbyparty: t.procedure
    .input(
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .int32()
          .nullable()
          .meta({ description: 'Divisions returning Member with Member ID voting records' })
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .boolean()
          .nullable()
          .meta({
            description: 'Divisions where member was a teller as well as if they actually voted',
          })
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        DivisionNumber: z
          .int32()
          .nullable()
          .meta({
            description:
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          })
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .int32()
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .int32()
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
      }),
    )
    .output(DivisionGroupByPartyViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsMembervoting: t.procedure
    .input(
      z.object({
        MemberId: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Id number of a Member whose voting records are to be returned' }),
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .boolean()
          .nullable()
          .meta({
            description: 'Divisions where member was a teller as well as if they actually voted',
          })
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        DivisionNumber: z
          .int32()
          .nullable()
          .meta({
            description:
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          })
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .int32()
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .int32()
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        skip: z
          .int32()
          .default(0)
          .meta({
            description: 'The number of records to skip. Must be a positive integer. Default is 0',
          })
          .exactOptional(),
        take: z
          .int32()
          .default(25)
          .meta({
            description:
              'The number of records to return per page. Must be more than 0. Default is 25',
          })
          .exactOptional(),
      }),
    )
    .output(MemberVotingRecordViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsSearch: t.procedure
    .input(
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .int32()
          .nullable()
          .meta({ description: 'Divisions returning Member with Member ID voting records' })
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .boolean()
          .nullable()
          .meta({
            description: 'Divisions where member was a teller as well as if they actually voted',
          })
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        DivisionNumber: z
          .int32()
          .nullable()
          .meta({
            description:
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          })
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .int32()
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .int32()
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        skip: z
          .int32()
          .default(0)
          .meta({
            description: 'The number of records to skip. Must be a positive integer. Default is 0',
          })
          .exactOptional(),
        take: z
          .int32()
          .default(25)
          .meta({
            description:
              'The number of records to return per page. Must be more than 0. Default is 25',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(DivisionViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsSearchTotalResults: t.procedure
    .input(
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .int32()
          .nullable()
          .meta({ description: 'Divisions returning Member with Member ID voting records' })
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .boolean()
          .nullable()
          .meta({
            description: 'Divisions where member was a teller as well as if they actually voted',
          })
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        DivisionNumber: z
          .int32()
          .nullable()
          .meta({
            description:
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          })
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .int32()
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .int32()
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsDivisionId: t.procedure
    .input(z.object({ divisionId: z.int32().meta({ description: 'Division with ID specified' }) }))
    .output(DivisionViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
