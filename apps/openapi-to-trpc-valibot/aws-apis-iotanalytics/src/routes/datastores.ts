import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const datastoresRouter = t.router({
  getDatastores: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListDatastoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatastores: t.procedure
    .input(
      v.object({
        datastoreName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The name of the data store.'),
        ),
        datastoreStorage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                serviceManagedS3: v.intersect([
                  ServiceManagedDatastoreS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
                customerManagedS3: v.intersect([
                  CustomerManagedDatastoreS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
                iotSiteWiseMultiLayerStorage: v.intersect([
                  DatastoreIotSiteWiseMultiLayerStorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
        ),
        retentionPeriod: v.optional(
          v.pipe(
            v.partial(
              v.object({
                unlimited: v.intersect([
                  UnlimitedRetentionPeriodSchema,
                  v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
                ]),
                numberOfDays: v.intersect([
                  RetentionPeriodInDaysSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('How long, in days, message data is kept.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('Metadata which can be used to manage the data store.'),
          ),
        ),
        fileFormatConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                jsonConfiguration: v.intersect([
                  JsonConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains the configuration information of the JSON format.'),
                  ),
                ]),
                parquetConfiguration: v.intersect([
                  ParquetConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains the configuration information of the Parquet format.'),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
            ),
          ),
        ),
        datastorePartitions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                partitions: v.intersect([
                  PartitionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(' A list of partition dimensions in a data store. '),
                  ),
                ]),
              }),
            ),
            v.description(' Contains information about the partition dimensions in a data store. '),
          ),
        ),
      }),
    )
    .output(CreateDatastoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatastoresDatastoreName: t.procedure
    .input(
      v.object({
        datastoreName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        includeStatistics: v.optional(v.boolean()),
      }),
    )
    .output(DescribeDatastoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatastoresDatastoreName: t.procedure
    .input(
      v.object({
        datastoreName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        retentionPeriod: v.optional(
          v.pipe(
            v.partial(
              v.object({
                unlimited: v.intersect([
                  UnlimitedRetentionPeriodSchema,
                  v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
                ]),
                numberOfDays: v.intersect([
                  RetentionPeriodInDaysSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('How long, in days, message data is kept.'),
          ),
        ),
        datastoreStorage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                serviceManagedS3: v.intersect([
                  ServiceManagedDatastoreS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
                customerManagedS3: v.intersect([
                  CustomerManagedDatastoreS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
                iotSiteWiseMultiLayerStorage: v.intersect([
                  DatastoreIotSiteWiseMultiLayerStorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
        ),
        fileFormatConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                jsonConfiguration: v.intersect([
                  JsonConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains the configuration information of the JSON format.'),
                  ),
                ]),
                parquetConfiguration: v.intersect([
                  ParquetConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains the configuration information of the Parquet format.'),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatastoresDatastoreName: t.procedure
    .input(
      v.object({
        datastoreName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
