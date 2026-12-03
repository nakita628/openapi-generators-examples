import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeleteReportDefinitionResultSchema,
  GetReportDefinitionResultSchema,
  ListReportDefinitionsResultSchema,
  PutReportDefinitionResultSchema,
  S3BucketSchema,
  S3PrefixSchema,
  UpdateReportDefinitionResultSchema,
} from '../components'

const t = initTRPC.create()

export const reportDefinitionRouter = t.router({
  getReportDefinitionReportId: t.procedure
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(GetReportDefinitionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportDefinitionReportId: t.procedure
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        reportDescription: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Required. Description of the report.'),
        ),
        reportFrequency: v.pipe(
          v.picklist(['MONTHLY', 'DAILY', 'ALL']),
          v.description('Required. The cadence to generate the report.'),
        ),
        format: v.pipe(
          v.picklist(['CSV', 'PARQUET']),
          v.description('Required. The format to use for the generated report.'),
        ),
        destinationS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the S3 bucket.')),
              ]),
              prefix: v.intersect([
                S3PrefixSchema,
                v.pipe(v.any(), v.description('Prefix for the location to write to.')),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          ),
        ),
      }),
    )
    .output(UpdateReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportDefinitionReportId: t.procedure
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DeleteReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDefinition: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.minCodePoints(1),
            v.maxCodePoints(102400),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        }),
      ),
    )
    .output(ListReportDefinitionsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportDefinition: t.procedure
    .input(
      v.object({
        reportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9A-Za-z\.\-_]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          ),
        ),
        reportDescription: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Required. Description of the report.'),
        ),
        reportFrequency: v.pipe(
          v.picklist(['MONTHLY', 'DAILY', 'ALL']),
          v.description('Required. The cadence to generate the report.'),
        ),
        format: v.pipe(
          v.picklist(['CSV', 'PARQUET']),
          v.description('Required. The format to use for the generated report.'),
        ),
        destinationS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the S3 bucket.')),
              ]),
              prefix: v.intersect([
                S3PrefixSchema,
                v.pipe(v.any(), v.description('Prefix for the location to write to.')),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          ),
        ),
      }),
    )
    .output(PutReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
