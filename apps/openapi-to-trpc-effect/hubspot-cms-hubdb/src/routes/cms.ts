import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  BatchResponseHubDbTableRowV3Schema,
  BatchResponseHubDbTableRowV3WithErrorsSchema,
  CollectionResponseWithTotalHubDbTableV3Schema,
  ColumnRequestSchema,
  HubDbTableRowBatchCloneRequestSchema,
  HubDbTableRowV3BatchUpdateRequestSchema,
  HubDbTableRowV3RequestSchema,
  HubDbTableRowV3Schema,
  HubDbTableV3RequestSchema,
  HubDbTableV3Schema,
  ImportResultSchema,
  UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
  VariantSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  getCmsHubdb202609Tables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          contentType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          isGetLocalizedSchema: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalHubDbTableV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609Tables: t.procedure
    .input(Schema.toStandardSchemaV1(HubDbTableV3RequestSchema))
    .output(Schema.toStandardSchemaV1(HubDbTableV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          contentType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          isGetLocalizedSchema: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalHubDbTableV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          includeForeignIds: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
          isGetLocalizedSchema: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          includeForeignIds: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
          isGetLocalizedSchema: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsHubdb202609TablesTableIdOrNameDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          includeForeignIds: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
          isGetLocalizedSchema: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
          allowChildTables: Schema.Boolean.annotate({
            description: 'Specifies whether child tables can be created',
            jsonSchemaExamples: [null],
          }),
          allowPublicApiAccess: Schema.Boolean.annotate({
            description: 'Specifies whether the table can be read by public without authorization',
            jsonSchemaExamples: [null],
          }),
          columns: Schema.Array(ColumnRequestSchema).annotate({
            description: 'List of columns in the table',
            jsonSchemaExamples: [null],
          }),
          dynamicMetaTags: Schema.Record(
            Schema.String,
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
            jsonSchemaExamples: [null],
          }),
          enableChildTablePages: Schema.Boolean.annotate({
            description: 'Specifies creation of multi-level dynamic pages using child tables',
            jsonSchemaExamples: [null],
          }),
          label: Schema.String.annotate({
            description: 'Label of the table',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description: 'Name of the table',
            jsonSchemaExamples: [null],
          }),
          useForPages: Schema.Boolean.annotate({
            description: 'Specifies whether the table can be used for creation of dynamic pages',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          copyRows: Schema.Boolean.annotate({
            description: 'Specifies whether to copy the rows during clone',
            jsonSchemaExamples: [null],
          }),
          isHubspotDefined: Schema.Boolean.annotate({
            description: 'Indicates whether the table is defined by HubSpot.',
            jsonSchemaExamples: [null],
          }),
          newLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new label for the cloned table',
              jsonSchemaExamples: [null],
            }),
          ),
          newName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new name for the cloned table',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameDraftExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          includeForeignIds: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          includeForeignIds: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          childTableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Specifies the value for the column child table id',
              jsonSchemaExamples: [null],
            }),
          displayIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The index position for displaying the row within the table.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
              jsonSchemaExamples: [null],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
              jsonSchemaExamples: [null],
            }),
          ),
          values: Schema.Record(Schema.String, VariantSchema).annotate({
            description: 'List of key value pairs with the column name and column value',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsBatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            description:
              'An array of strings representing the batch input values. Each item in the array is a string.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(HubDbTableRowBatchCloneRequestSchema).annotate({
            description:
              'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(HubDbTableRowV3RequestSchema).annotate({
            description:
              'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            description:
              'An array of strings representing the batch input values. Each item in the array is a string.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3WithErrorsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            description:
              'An array of strings representing the batch input values. Each item in the array is a string.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(HubDbTableRowV3BatchUpdateRequestSchema).annotate({
            description:
              'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(HubDbTableRowV3BatchUpdateRequestSchema).annotate({
            description:
              'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableRowV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableRowV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          childTableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Specifies the value for the column child table id',
              jsonSchemaExamples: [null],
            }),
          displayIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The index position for displaying the row within the table.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
              jsonSchemaExamples: [null],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
              jsonSchemaExamples: [null],
            }),
          ),
          values: Schema.Record(Schema.String, VariantSchema).annotate({
            description: 'List of key value pairs with the column name and column value',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          childTableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Specifies the value for the column child table id',
              jsonSchemaExamples: [null],
            }),
          displayIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The index position for displaying the row within the table.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
              jsonSchemaExamples: [null],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
              jsonSchemaExamples: [null],
            }),
          ),
          values: Schema.Record(Schema.String, VariantSchema).annotate({
            description: 'List of key value pairs with the column name and column value',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableRowV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          includeForeignIds: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubDbTableV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          versionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
