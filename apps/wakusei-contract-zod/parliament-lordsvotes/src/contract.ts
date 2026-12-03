import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ComparatorsSchema,
  DivisionGroupByPartyViewModelSchema,
  DivisionViewModelSchema,
  MemberVotingRecordViewModelSchema,
} from './components'

export const contract = {
  getDataDivisionsGroupedbyparty: oc
    .route({
      method: 'GET',
      path: '/data/Divisions/groupedbyparty',
      tags: ['Divisions'],
      summary: 'Return Divisions results grouped by party',
      description: 'Get a list of Divisions which contain grouped by party',
      successDescription: 'List of divisions with votes grouped by party',
    })
    .input(
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Divisions returning Member with Member ID voting records' }),
          )
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
          )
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
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
          )
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
      }),
    )
    .output(DivisionGroupByPartyViewModelSchema),
  getDataDivisionsMembervoting: oc
    .route({
      method: 'GET',
      path: '/data/Divisions/membervoting',
      tags: ['Divisions'],
      summary: 'Return voting records for a Member',
      description: 'Get a list of voting records for a Member.',
      successDescription: 'List of voting records for a member',
    })
    .input(
      z.object({
        MemberId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .meta({ description: 'Id number of a Member whose voting records are to be returned' }),
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
          )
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
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
          )
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({
            description: 'The number of records to skip. Must be a positive integer. Default is 0',
          })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .meta({
            description:
              'The number of records to return per page. Must be more than 0. Default is 25',
          })
          .exactOptional(),
      }),
    )
    .output(MemberVotingRecordViewModelSchema),
  getDataDivisionsSearch: oc
    .route({
      method: 'GET',
      path: '/data/Divisions/search',
      tags: ['Divisions'],
      summary: 'Return a list of Divisions',
      description: 'Get a list of Divisions which meet the specified criteria.',
      successDescription: 'List of divisions matching specified parameters',
    })
    .input(
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Divisions returning Member with Member ID voting records' }),
          )
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
          )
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
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
          )
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({
            description: 'The number of records to skip. Must be a positive integer. Default is 0',
          })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .meta({
            description:
              'The number of records to return per page. Must be more than 0. Default is 25',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(DivisionViewModelSchema)),
  getDataDivisionsSearchTotalResults: oc
    .route({
      method: 'GET',
      path: '/data/Divisions/searchTotalResults',
      tags: ['Divisions'],
      summary: 'Return total results count',
      description:
        'Get total count of Divisions meeting the specified query, useful for paging lists etc...',
      successDescription: 'Division with id matching given divisionId',
    })
    .input(
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Divisions returning Member with Member ID voting records' }),
          )
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
          )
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
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
          )
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
      }),
    )
    .output(z.int32()),
  getDataDivisionsDivisionId: oc
    .route({
      method: 'GET',
      path: '/data/Divisions/{divisionId}',
      tags: ['Divisions'],
      summary: 'Return a Division',
      description: 'Get a single Division which has the Id specified.',
      successDescription: 'Division with id matching given divisionId',
    })
    .input(
      z.object({
        divisionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Division with ID specified' }),
      }),
    )
    .output(DivisionViewModelSchema),
}
