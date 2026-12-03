import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CdrGetSyncUsageReportResponseSchema,
  ExternalWdrGetDetailResponseSchema,
  MdrDeleteDetailReportResponseSchema,
  MdrDeleteUsageReportsResponseSchema,
  MdrGetDetailReportByIdResponseSchema,
  MdrGetDetailReportResponseSchema,
  MdrGetDetailResponseSchema,
  MdrGetSyncUsageReportResponseSchema,
  MdrGetUsageReportsByIdResponseSchema,
  MdrGetUsageReportsResponseSchema,
  MdrPostDetailReportRequestSchema,
  MdrPostDetailReportResponseSchema,
  MdrPostUsageReportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsBatchMdrReports: t.procedure
    .input(
      z.object({
        'page[number]': z.int32().default(1).exactOptional(),
        'page[size]': z.int32().default(20).exactOptional(),
      }),
    )
    .output(MdrGetDetailReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsBatchMdrReports: t.procedure
    .input(MdrPostDetailReportRequestSchema)
    .output(MdrPostDetailReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsBatchMdrReportsId: t.procedure
    .output(MdrGetDetailReportByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsBatchMdrReportsId: t.procedure
    .output(MdrDeleteDetailReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsCdrUsageReportsSync: t.procedure
    .input(
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        aggregation_type: z
          .enum(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP'])
          .meta({ examples: ['no_aggregation'] }),
        product_breakdown: z
          .enum(['NO_BREAKDOWN', 'DID_VS_TOLL_FREE', 'COUNTRY', 'DID_VS_TOLL_FREE_PER_COUNTRY'])
          .meta({ examples: ['no_breakdown'] }),
        connections: z
          .array(z.number().meta({ examples: [1234567890123] }))
          .meta({ examples: [1234567890123] })
          .exactOptional(),
      }),
    )
    .output(CdrGetSyncUsageReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMdrUsageReports: t.procedure
    .input(
      z.object({
        'page[number]': z.int32().default(1).exactOptional(),
        'page[size]': z.int32().default(20).exactOptional(),
      }),
    )
    .output(MdrGetUsageReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsMdrUsageReports: t.procedure.output(MdrPostUsageReportsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsMdrUsageReportsSync: t.procedure
    .input(
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        aggregation_type: z
          .enum(['NO_AGGREGATION', 'PROFILE', 'TAGS'])
          .meta({ examples: ['profile'] }),
        profiles: z
          .array(z.string().meta({ examples: ['My profile'] }))
          .meta({ examples: ['My profile'] })
          .exactOptional(),
      }),
    )
    .output(MdrGetSyncUsageReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMdrUsageReportsId: t.procedure
    .output(MdrGetUsageReportsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsMdrUsageReportsId: t.procedure
    .output(MdrDeleteUsageReportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMdrs: t.procedure
    .input(
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        id: z
          .string()
          .meta({ description: 'Message uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
          .exactOptional(),
        direction: z
          .enum(['INBOUND', 'OUTBOUND'])
          .meta({ description: 'Direction (inbound or outbound)', examples: ['INBOUND'] })
          .exactOptional(),
        profile: z
          .string()
          .meta({ description: 'Name of the profile', examples: ['My profile'] })
          .exactOptional(),
        cld: z
          .string()
          .meta({ description: 'Destination number', examples: ['+15551237654'] })
          .exactOptional(),
        cli: z
          .string()
          .meta({ description: 'Origination number', examples: ['+15551237654'] })
          .exactOptional(),
        status: z
          .enum([
            'GW_TIMEOUT',
            'DELIVERED',
            'DLR_UNCONFIRMED',
            'DLR_TIMEOUT',
            'RECEIVED',
            'GW_REJECT',
            'FAILED',
          ])
          .meta({ description: 'Message status', examples: ['DELIVERED'] })
          .exactOptional(),
        message_type: z
          .enum(['SMS', 'MMS'])
          .meta({ description: 'Type of message', examples: ['SMS'] })
          .exactOptional(),
      }),
    )
    .output(MdrGetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsWdrs: t.procedure
    .input(
      z.object({
        start_date: z
          .string()
          .meta({ examples: ['2021-05-01T00:00:00Z'] })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ examples: ['2021-06-01T00:00:00Z'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'WDR uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
          .exactOptional(),
        mcc: z
          .string()
          .meta({ description: 'Mobile country code', examples: ['204'] })
          .exactOptional(),
        mnc: z
          .string()
          .meta({ description: 'Mobile network code', examples: ['01'] })
          .exactOptional(),
        imsi: z
          .string()
          .meta({ description: 'International mobile subscriber identity', examples: ['123456'] })
          .exactOptional(),
        sim_group_name: z
          .string()
          .meta({ description: 'Sim group name', examples: ['sim name'] })
          .exactOptional(),
        sim_group_id: z
          .string()
          .meta({
            description: 'Sim group unique identifier',
            examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'],
          })
          .exactOptional(),
        sim_card_id: z
          .string()
          .meta({
            description: 'Sim card unique identifier',
            examples: ['877f80a6-e5b2-4687-9a04-88076265720f'],
          })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Phone number', examples: ['+12345678910'] })
          .exactOptional(),
        'page[number]': z.int32().default(1).exactOptional(),
        'page[size]': z.int32().default(20).exactOptional(),
        sort: z
          .array(z.string())
          .meta({
            description:
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            examples: ['created_at'],
          })
          .exactOptional(),
      }),
    )
    .output(ExternalWdrGetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
