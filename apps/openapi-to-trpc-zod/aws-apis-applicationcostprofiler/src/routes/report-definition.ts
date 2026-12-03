import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetReportDefinitionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportDefinitionReportId: t.procedure
    .input(
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
        reportDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .meta({ description: 'Required. Description of the report.' }),
        reportFrequency: z
          .enum(['MONTHLY', 'DAILY', 'ALL'])
          .meta({ description: 'Required. The cadence to generate the report.' }),
        format: z
          .enum(['CSV', 'PARQUET'])
          .meta({ description: 'Required. The format to use for the generated report.' }),
        destinationS3Location: z
          .object({
            bucket: z
              .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
              .exactOptional(),
            prefix: z
              .intersection(
                S3PrefixSchema,
                z.any().meta({ description: 'Prefix for the location to write to.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          }),
      }),
    )
    .output(UpdateReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportDefinitionReportId: t.procedure
    .input(
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDefinition: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .min(1)
          .max(102400)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListReportDefinitionsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportDefinition: t.procedure
    .input(
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255)
          .meta({
            description:
              'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          }),
        reportDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .meta({ description: 'Required. Description of the report.' }),
        reportFrequency: z
          .enum(['MONTHLY', 'DAILY', 'ALL'])
          .meta({ description: 'Required. The cadence to generate the report.' }),
        format: z
          .enum(['CSV', 'PARQUET'])
          .meta({ description: 'Required. The format to use for the generated report.' }),
        destinationS3Location: z
          .object({
            bucket: z
              .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
              .exactOptional(),
            prefix: z
              .intersection(
                S3PrefixSchema,
                z.any().meta({ description: 'Prefix for the location to write to.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          }),
      }),
    )
    .output(PutReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
