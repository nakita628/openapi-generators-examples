import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateDatastoreResponseSchema,
  CustomerManagedDatastoreS3StorageSchema,
  DatastoreIotSiteWiseMultiLayerStorageSchema,
  DescribeDatastoreResponseSchema,
  JsonConfigurationSchema,
  ListDatastoresResponseSchema,
  ParquetConfigurationSchema,
  PartitionsSchema,
  RetentionPeriodInDaysSchema,
  ServiceManagedDatastoreS3StorageSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
} from '../components'

export const getDatastores = os
  .route({
    method: 'GET',
    path: '/datastores',
    description: 'Retrieves a list of data stores.',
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
  .output(ListDatastoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatastores = os
  .route({
    method: 'POST',
    path: '/datastores',
    description: 'Creates a data store, which is a repository for messages.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      datastoreName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the data store.' }),
      datastoreStorage: z
        .object({
          serviceManagedS3: z
            .intersection(
              ServiceManagedDatastoreS3StorageSchema,
              z
                .any()
                .meta({
                  description:
                    "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                }),
            )
            .exactOptional(),
          customerManagedS3: z
            .intersection(
              CustomerManagedDatastoreS3StorageSchema,
              z
                .any()
                .meta({
                  description:
                    "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                }),
            )
            .exactOptional(),
          iotSiteWiseMultiLayerStorage: z
            .intersection(
              DatastoreIotSiteWiseMultiLayerStorageSchema,
              z
                .any()
                .meta({
                  description:
                    " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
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
      tags: z
        .array(TagSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Metadata which can be used to manage the data store.' })
        .exactOptional(),
      fileFormatConfiguration: z
        .object({
          jsonConfiguration: z
            .intersection(
              JsonConfigurationSchema,
              z
                .any()
                .meta({
                  description: 'Contains the configuration information of the JSON format.',
                }),
            )
            .exactOptional(),
          parquetConfiguration: z
            .intersection(
              ParquetConfigurationSchema,
              z
                .any()
                .meta({
                  description: 'Contains the configuration information of the Parquet format.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        })
        .exactOptional(),
      datastorePartitions: z
        .object({
          partitions: z
            .intersection(
              PartitionsSchema,
              z.any().meta({ description: ' A list of partition dimensions in a data store. ' }),
            )
            .exactOptional(),
        })
        .meta({
          description: ' Contains information about the partition dimensions in a data store. ',
        })
        .exactOptional(),
    }),
  )
  .output(CreateDatastoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatastoresDatastoreName = os
  .route({
    method: 'GET',
    path: '/datastores/{datastoreName}',
    description: 'Retrieves information about a data store.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      datastoreName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
      includeStatistics: z.stringbool().exactOptional(),
    }),
  )
  .output(DescribeDatastoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatastoresDatastoreName = os
  .route({
    method: 'PUT',
    path: '/datastores/{datastoreName}',
    description: 'Used to update the settings of a data store.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      datastoreName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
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
      datastoreStorage: z
        .object({
          serviceManagedS3: z
            .intersection(
              ServiceManagedDatastoreS3StorageSchema,
              z
                .any()
                .meta({
                  description:
                    "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                }),
            )
            .exactOptional(),
          customerManagedS3: z
            .intersection(
              CustomerManagedDatastoreS3StorageSchema,
              z
                .any()
                .meta({
                  description:
                    "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                }),
            )
            .exactOptional(),
          iotSiteWiseMultiLayerStorage: z
            .intersection(
              DatastoreIotSiteWiseMultiLayerStorageSchema,
              z
                .any()
                .meta({
                  description:
                    " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        })
        .exactOptional(),
      fileFormatConfiguration: z
        .object({
          jsonConfiguration: z
            .intersection(
              JsonConfigurationSchema,
              z
                .any()
                .meta({
                  description: 'Contains the configuration information of the JSON format.',
                }),
            )
            .exactOptional(),
          parquetConfiguration: z
            .intersection(
              ParquetConfigurationSchema,
              z
                .any()
                .meta({
                  description: 'Contains the configuration information of the Parquet format.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatastoresDatastoreName = os
  .route({
    method: 'DELETE',
    path: '/datastores/{datastoreName}',
    description: 'Deletes the specified data store.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      datastoreName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
