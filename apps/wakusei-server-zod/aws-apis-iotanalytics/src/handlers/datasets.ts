import { os } from '@orpc/server'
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

export const getDatasets = os
  .route({
    method: 'GET',
    path: '/datasets',
    description: 'Retrieves information about datasets.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasets = os
  .route({
    method: 'POST',
    path: '/datasets',
    description:
      'Used to create a dataset. A dataset stores data retrieved from a data store by applying a <code>queryAction</code> (a SQL query) or a <code>containerAction</code> (executing a containerized application). This operation creates the skeleton of a dataset. The dataset can be populated manually by calling <code>CreateDatasetContent</code> or automatically according to a trigger you specify.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
                .meta({ description: 'If true, unlimited versions of dataset contents are kept.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetNameContent = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetName}/content',
    description: 'Retrieves the contents of a dataset as presigned URIs.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetsDatasetNameContent = os
  .route({
    method: 'POST',
    path: '/datasets/{datasetName}/content',
    description:
      'Creates the content of a dataset by applying a <code>queryAction</code> (a SQL query) or a <code>containerAction</code> (executing a containerized application).',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsDatasetNameContent = os
  .route({
    method: 'DELETE',
    path: '/datasets/{datasetName}/content',
    description: 'Deletes the content of the specified dataset.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetName = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetName}',
    description: 'Retrieves information about a dataset.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatasetsDatasetName = os
  .route({
    method: 'PUT',
    path: '/datasets/{datasetName}',
    description: 'Updates the settings of a dataset.',
    successDescription: 'Success',
  })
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
                .meta({ description: 'If true, unlimited versions of dataset contents are kept.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsDatasetName = os
  .route({
    method: 'DELETE',
    path: '/datasets/{datasetName}',
    description:
      '<p>Deletes the specified dataset.</p> <p>You do not have to delete the content of the dataset before you perform this operation.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      datasetName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetNameContents = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetName}/contents',
    description: 'Lists information about dataset contents that have been created.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      datasetName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      scheduledOnOrAfter: z.iso.datetime({ offset: true }).exactOptional(),
      scheduledBefore: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(ListDatasetContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
