import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDatasetContentResponseSchema,
  CreateDatasetResponseSchema,
  DatasetActionSchema,
  DatasetContentDeliveryRuleSchema,
  DatasetTriggerSchema,
  DescribeDatasetResponseSchema,
  GetDatasetContentResponseSchema,
  LateDataRuleSchema,
  ListDatasetContentsResponseSchema,
  ListDatasetsResponseSchema,
  MaxVersionsSchema,
  RetentionPeriodInDaysSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
  UnlimitedVersioningSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasets: t.procedure
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the dataset.' }),
        actions: z
          .array(DatasetActionSchema)
          .length(1)
          .meta({ description: 'A list of actions that create the dataset contents.' }),
        triggers: z
          .array(DatasetTriggerSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
          })
          .exactOptional(),
        contentDeliveryRules: z
          .array(DatasetContentDeliveryRuleSchema)
          .min(0)
          .max(20)
          .meta({
            description:
              'When dataset contents are created, they are delivered to destinations specified here.',
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        versioningConfiguration: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedVersioningSchema,
                z
                  .any()
                  .meta({
                    description: 'If true, unlimited versions of dataset contents are kept.',
                  }),
              )
              .exactOptional(),
            maxVersions: z
              .intersection(
                MaxVersionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the versioning of dataset contents.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Metadata which can be used to manage the dataset.' })
          .exactOptional(),
        lateDataRules: z
          .array(LateDataRuleSchema)
          .length(1)
          .meta({
            description:
              'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetNameContent: t.procedure
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        versionId: z.string().min(7).max(36).exactOptional(),
      }),
    )
    .output(GetDatasetContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetNameContent: t.procedure
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        versionId: z
          .string()
          .min(7)
          .max(36)
          .meta({
            description:
              'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDatasetContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsDatasetNameContent: t.procedure
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        versionId: z.string().min(7).max(36).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetName: t.procedure
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsDatasetName: t.procedure
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        actions: z
          .array(DatasetActionSchema)
          .length(1)
          .meta({ description: 'A list of <code>DatasetAction</code> objects.' }),
        triggers: z
          .array(DatasetTriggerSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
          })
          .exactOptional(),
        contentDeliveryRules: z
          .array(DatasetContentDeliveryRuleSchema)
          .min(0)
          .max(20)
          .meta({
            description:
              'When dataset contents are created, they are delivered to destinations specified here.',
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        versioningConfiguration: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedVersioningSchema,
                z
                  .any()
                  .meta({
                    description: 'If true, unlimited versions of dataset contents are kept.',
                  }),
              )
              .exactOptional(),
            maxVersions: z
              .intersection(
                MaxVersionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the versioning of dataset contents.' })
          .exactOptional(),
        lateDataRules: z
          .array(LateDataRuleSchema)
          .length(1)
          .meta({
            description:
              'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsDatasetName: t.procedure
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetNameContents: t.procedure
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        scheduledOnOrAfter: z.iso.datetime({ offset: true }).exactOptional(),
        scheduledBefore: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListDatasetContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
