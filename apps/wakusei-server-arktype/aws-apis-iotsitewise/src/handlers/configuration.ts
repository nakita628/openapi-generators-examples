import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CustomerManagedS3StorageSchema,
  DescribeDefaultEncryptionConfigurationResponseSchema,
  DescribeStorageConfigurationResponseSchema,
  NumberOfDaysSchema,
  PutDefaultEncryptionConfigurationResponseSchema,
  PutStorageConfigurationResponseSchema,
  UnlimitedSchema,
} from '../components'

export const getConfigurationAccountEncryption = os
  .route({
    method: 'GET',
    path: '/configuration/account/encryption',
    description:
      'Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified Region. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/key-management.html">Key management</a> in the <i>IoT SiteWise User Guide</i>.',
    successDescription: 'Success',
  })
  .output(DescribeDefaultEncryptionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfigurationAccountEncryption = os
  .route({
    method: 'POST',
    path: '/configuration/account/encryption',
    description:
      'Sets the default encryption configuration for the Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/key-management.html">Key management</a> in the <i>IoT SiteWise User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      encryptionType: type("'SITEWISE_DEFAULT_ENCRYPTION' | 'KMS_BASED_ENCRYPTION'").describe(
        'The type of encryption used for the encryption configuration.',
      ),
      'kmsKeyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
        ),
    }),
  )
  .output(PutDefaultEncryptionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigurationAccountStorage = os
  .route({
    method: 'GET',
    path: '/configuration/account/storage',
    description: 'Retrieves information about the storage configuration for IoT SiteWise.',
    successDescription: 'Success',
  })
  .output(DescribeStorageConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfigurationAccountStorage = os
  .route({
    method: 'POST',
    path: '/configuration/account/storage',
    description: 'Configures storage settings for IoT SiteWise.',
    successDescription: 'Success',
  })
  .input(
    type({
      storageType: type("'SITEWISE_DEFAULT_STORAGE' | 'MULTI_LAYER_STORAGE'").describe(
        '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      ),
      'multiLayerStorage?': type({
        'customerManagedS3Storage?': type(CustomerManagedS3StorageSchema).and(
          type('unknown').describe(
            'Contains information about a customer managed Amazon S3 bucket.',
          ),
        ),
      }).describe('Contains information about the storage destination.'),
      'disassociatedDataStorage?': type("'ENABLED' | 'DISABLED'").describe(
        "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
      ),
      'retentionPeriod?': type({
        'numberOfDays?': type(NumberOfDaysSchema).and(
          type('unknown').describe(
            '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
          ),
        ),
        'unlimited?': type(UnlimitedSchema).and(
          type('unknown').describe(
            '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
          ),
        ),
      }).describe(
        'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
      ),
    }),
  )
  .output(PutStorageConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
