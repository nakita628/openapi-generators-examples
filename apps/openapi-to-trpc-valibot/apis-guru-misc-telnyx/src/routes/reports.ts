import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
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
      v.object({
        start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        aggregation_type: v.pipe(
          v.picklist(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP']),
          v.metadata({ examples: ['no_aggregation'] }),
        ),
        product_breakdown: v.pipe(
          v.picklist([
            'NO_BREAKDOWN',
            'DID_VS_TOLL_FREE',
            'COUNTRY',
            'DID_VS_TOLL_FREE_PER_COUNTRY',
          ]),
          v.metadata({ examples: ['no_breakdown'] }),
        ),
        connections: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.metadata({ examples: [1234567890123] }))),
            v.metadata({ examples: [1234567890123] }),
          ),
        ),
      }),
    )
    .output(CdrGetSyncUsageReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMdrUsageReports: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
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
      v.object({
        start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        aggregation_type: v.pipe(
          v.picklist(['NO_AGGREGATION', 'PROFILE', 'TAGS']),
          v.metadata({ examples: ['profile'] }),
        ),
        profiles: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['My profile'] }))),
            v.metadata({ examples: ['My profile'] }),
          ),
        ),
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
      v.partial(
        v.object({
          start_date: v.string(),
          end_date: v.string(),
          id: v.pipe(
            v.string(),
            v.description('Message uuid'),
            v.metadata({ examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] }),
          ),
          direction: v.pipe(
            v.picklist(['INBOUND', 'OUTBOUND']),
            v.description('Direction (inbound or outbound)'),
            v.metadata({ examples: ['INBOUND'] }),
          ),
          profile: v.pipe(
            v.string(),
            v.description('Name of the profile'),
            v.metadata({ examples: ['My profile'] }),
          ),
          cld: v.pipe(
            v.string(),
            v.description('Destination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
          cli: v.pipe(
            v.string(),
            v.description('Origination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
          status: v.pipe(
            v.picklist([
              'GW_TIMEOUT',
              'DELIVERED',
              'DLR_UNCONFIRMED',
              'DLR_TIMEOUT',
              'RECEIVED',
              'GW_REJECT',
              'FAILED',
            ]),
            v.description('Message status'),
            v.metadata({ examples: ['DELIVERED'] }),
          ),
          message_type: v.pipe(
            v.picklist(['SMS', 'MMS']),
            v.description('Type of message'),
            v.metadata({ examples: ['SMS'] }),
          ),
        }),
      ),
    )
    .output(MdrGetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsWdrs: t.procedure
    .input(
      v.object({
        start_date: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2021-05-01T00:00:00Z'] })),
        ),
        end_date: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2021-06-01T00:00:00Z'] })),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('WDR uuid'),
            v.metadata({ examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] }),
          ),
        ),
        mcc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile country code'),
            v.metadata({ examples: ['204'] }),
          ),
        ),
        mnc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile network code'),
            v.metadata({ examples: ['01'] }),
          ),
        ),
        imsi: v.optional(
          v.pipe(
            v.string(),
            v.description('International mobile subscriber identity'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        sim_group_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim group name'),
            v.metadata({ examples: ['sim name'] }),
          ),
        ),
        sim_group_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim group unique identifier'),
            v.metadata({ examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'] }),
          ),
        ),
        sim_card_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim card unique identifier'),
            v.metadata({ examples: ['877f80a6-e5b2-4687-9a04-88076265720f'] }),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description('Phone number'),
            v.metadata({ examples: ['+12345678910'] }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            ),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
      }),
    )
    .output(ExternalWdrGetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
