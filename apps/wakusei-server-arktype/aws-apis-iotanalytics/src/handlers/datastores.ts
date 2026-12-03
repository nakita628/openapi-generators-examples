import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      datastoreName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the data store.'),
      'datastoreStorage?': type({
        'serviceManagedS3?': type(ServiceManagedDatastoreS3StorageSchema).and(
          type('unknown').describe(
            "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
        'customerManagedS3?': type(CustomerManagedDatastoreS3StorageSchema).and(
          type('unknown').describe(
            "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
        'iotSiteWiseMultiLayerStorage?': type(DatastoreIotSiteWiseMultiLayerStorageSchema).and(
          type('unknown').describe(
            " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
      }).describe(
        "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
      ),
      'retentionPeriod?': type({
        'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
          type('unknown').describe('If true, message data is kept indefinitely.'),
        ),
        'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
          type('unknown').describe(
            'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
          ),
        ),
      }).describe('How long, in days, message data is kept.'),
      'tags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Metadata which can be used to manage the data store.'),
      'fileFormatConfiguration?': type({
        'jsonConfiguration?': type(JsonConfigurationSchema).and(
          type('unknown').describe('Contains the configuration information of the JSON format.'),
        ),
        'parquetConfiguration?': type(ParquetConfigurationSchema).and(
          type('unknown').describe('Contains the configuration information of the Parquet format.'),
        ),
      }).describe(
        '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
      ),
      'datastorePartitions?': type({
        'partitions?': type(PartitionsSchema).and(
          type('unknown').describe(' A list of partition dimensions in a data store. '),
        ),
      }).describe(' Contains information about the partition dimensions in a data store. '),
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
    type({
      datastoreName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'includeStatistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      datastoreName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'retentionPeriod?': type({
        'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
          type('unknown').describe('If true, message data is kept indefinitely.'),
        ),
        'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
          type('unknown').describe(
            'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
          ),
        ),
      }).describe('How long, in days, message data is kept.'),
      'datastoreStorage?': type({
        'serviceManagedS3?': type(ServiceManagedDatastoreS3StorageSchema).and(
          type('unknown').describe(
            "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
        'customerManagedS3?': type(CustomerManagedDatastoreS3StorageSchema).and(
          type('unknown').describe(
            "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
        'iotSiteWiseMultiLayerStorage?': type(DatastoreIotSiteWiseMultiLayerStorageSchema).and(
          type('unknown').describe(
            " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
      }).describe(
        "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
      ),
      'fileFormatConfiguration?': type({
        'jsonConfiguration?': type(JsonConfigurationSchema).and(
          type('unknown').describe('Contains the configuration information of the JSON format.'),
        ),
        'parquetConfiguration?': type(ParquetConfigurationSchema).and(
          type('unknown').describe('Contains the configuration information of the Parquet format.'),
        ),
      }).describe(
        '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
      ),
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
    type({
      datastoreName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
