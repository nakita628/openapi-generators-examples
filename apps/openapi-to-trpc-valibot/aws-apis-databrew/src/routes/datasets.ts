import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateDatasetResponseSchema,
  CsvOptionsSchema,
  DataCatalogInputDefinitionSchema,
  DatabaseInputDefinitionSchema,
  DeleteDatasetResponseSchema,
  DescribeDatasetResponseSchema,
  ExcelOptionsSchema,
  FilesLimitSchema,
  FilterExpressionSchema,
  JsonOptionsSchema,
  ListDatasetsResponseSchema,
  MetadataSchema,
  PathParametersMapSchema,
  S3LocationSchema,
  TagValueSchema,
  UpdateDatasetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasets: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        ),
        Format: v.optional(
          v.pipe(
            v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
            v.description(
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
            ),
          ),
        ),
        FormatOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Json: v.intersect([
                  JsonOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how JSON input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Excel: v.intersect([
                  ExcelOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how Excel input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Csv: v.intersect([
                  CsvOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how CSV input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
            ),
          ),
        ),
        Input: v.pipe(
          v.partial(
            v.object({
              S3InputDefinition: v.intersect([
                S3LocationSchema,
                v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
              ]),
              DataCatalogInputDefinition: v.intersect([
                DataCatalogInputDefinitionSchema,
                v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
              ]),
              DatabaseInputDefinition: v.intersect([
                DatabaseInputDefinitionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Connection information for dataset input files stored in a database.',
                  ),
                ),
              ]),
              Metadata: v.intersect([
                MetadataSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Contains additional resource information needed for specific datasets.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
          ),
        ),
        PathOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LastModifiedDateCondition: v.intersect([
                  FilterExpressionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                    ),
                  ),
                ]),
                FilesLimit: v.intersect([
                  FilesLimitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure imposes a limit on a number of files that should be selected.',
                    ),
                  ),
                ]),
                Parameters: v.intersect([
                  PathParametersMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Metadata tags to apply to this dataset.'),
          ),
        ),
      }),
    )
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Format: v.optional(
          v.pipe(
            v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
            v.description(
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
            ),
          ),
        ),
        FormatOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Json: v.intersect([
                  JsonOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how JSON input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Excel: v.intersect([
                  ExcelOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how Excel input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Csv: v.intersect([
                  CsvOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how CSV input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
            ),
          ),
        ),
        Input: v.pipe(
          v.partial(
            v.object({
              S3InputDefinition: v.intersect([
                S3LocationSchema,
                v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
              ]),
              DataCatalogInputDefinition: v.intersect([
                DataCatalogInputDefinitionSchema,
                v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
              ]),
              DatabaseInputDefinition: v.intersect([
                DatabaseInputDefinitionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Connection information for dataset input files stored in a database.',
                  ),
                ),
              ]),
              Metadata: v.intersect([
                MetadataSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Contains additional resource information needed for specific datasets.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
          ),
        ),
        PathOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LastModifiedDateCondition: v.intersect([
                  FilterExpressionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                    ),
                  ),
                ]),
                FilesLimit: v.intersect([
                  FilesLimitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure imposes a limit on a number of files that should be selected.',
                    ),
                  ),
                ]),
                Parameters: v.intersect([
                  PathParametersMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
