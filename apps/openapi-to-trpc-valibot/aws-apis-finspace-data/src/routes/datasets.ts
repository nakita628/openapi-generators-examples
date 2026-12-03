import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateChangesetResponseSchema,
  CreateDataViewResponseSchema,
  DataViewDestinationTypeSchema,
  ExportFileFormatSchema,
  GetChangesetResponseSchema,
  GetDataViewResponseSchema,
  GetExternalDataViewAccessDetailsResponseSchema,
  ListChangesetsResponseSchema,
  ListDataViewsResponseSchema,
  S3DestinationFormatOptionsSchema,
  StringMapValueSchema,
  StringValueLength1to255Schema,
  UpdateChangesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasetsDatasetIdChangesetsv2: t.procedure
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListChangesetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdChangesetsv2: t.procedure
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        changeType: v.pipe(
          v.picklist(['REPLACE', 'APPEND', 'MODIFY']),
          v.description('Indicates how the given change will be applied to the dataset.'),
        ),
        sourceParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Source Parameters of a Changeset'),
        ),
        formatParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Format Parameters of a Changeset'),
        ),
      }),
    )
    .output(CreateChangesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdDataviewsv2: t.procedure
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(ListDataViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdDataviewsv2: t.procedure
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        autoUpdate: v.optional(v.pipe(v.boolean(), v.description('Common Boolean data type'))),
        sortColumns: v.optional(
          v.pipe(
            v.array(StringValueLength1to255Schema),
            v.description('DataView Sort Column List'),
          ),
        ),
        partitionColumns: v.optional(
          v.pipe(
            v.array(StringValueLength1to255Schema),
            v.description('DataView Partition Column List'),
          ),
        ),
        asOfTimestamp: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Milliseconds since UTC epoch')),
        ),
        destinationTypeParams: v.pipe(
          v.partial(
            v.object({
              destinationType: v.intersect([
                DataViewDestinationTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
                  ),
                ),
              ]),
              s3DestinationExportFileFormat: v.intersect([
                ExportFileFormatSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
                  ),
                ),
              ]),
              s3DestinationExportFileFormatOptions: v.intersect([
                S3DestinationFormatOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Structure for the Dataview destination type parameters.'),
        ),
      }),
    )
    .output(CreateDataViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdChangesetsv2ChangesetId: t.procedure
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        changesetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID used to identify a Changeset'),
        ),
      }),
    )
    .output(GetChangesetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsDatasetIdChangesetsv2ChangesetId: t.procedure
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        changesetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID used to identify a Changeset'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        sourceParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Source Parameters of a Changeset'),
        ),
        formatParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Format Parameters of a Changeset'),
        ),
      }),
    )
    .output(UpdateChangesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdDataviewsv2DataviewId: t.procedure
    .input(
      v.object({
        dataviewId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('DataView ID'),
        ),
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
    )
    .output(GetDataViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetails: t.procedure
    .input(
      v.object({
        dataviewId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('DataView ID'),
        ),
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
    )
    .output(GetExternalDataViewAccessDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
