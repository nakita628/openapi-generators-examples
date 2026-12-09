import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
          contentType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          isGetLocalizedSchema: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          sort: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(CollectionResponseWithTotalHubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609Tables: t.procedure
    .input(HubDbTableV3RequestSchema)
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesDraft: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
          contentType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          isGetLocalizedSchema: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          sort: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(CollectionResponseWithTotalHubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrName: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        includeForeignIds: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        isGetLocalizedSchema: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrName: t.procedure
    .input(v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameDraft: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        includeForeignIds: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        isGetLocalizedSchema: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsHubdb202609TablesTableIdOrNameDraft: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        includeForeignIds: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        isGetLocalizedSchema: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        allowChildTables: v.pipe(
          v.boolean(),
          v.description('Specifies whether child tables can be created'),
          v.metadata({ examples: [null] }),
        ),
        allowPublicApiAccess: v.pipe(
          v.boolean(),
          v.description('Specifies whether the table can be read by public without authorization'),
          v.metadata({ examples: [null] }),
        ),
        columns: v.pipe(
          v.array(ColumnRequestSchema),
          v.description('List of columns in the table'),
          v.metadata({ examples: [null] }),
        ),
        dynamicMetaTags: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
          ),
          v.metadata({ examples: [null] }),
        ),
        enableChildTablePages: v.pipe(
          v.boolean(),
          v.description('Specifies creation of multi-level dynamic pages using child tables'),
          v.metadata({ examples: [null] }),
        ),
        label: v.pipe(
          v.string(),
          v.description('Label of the table'),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the table'),
          v.metadata({ examples: [null] }),
        ),
        useForPages: v.pipe(
          v.boolean(),
          v.description('Specifies whether the table can be used for creation of dynamic pages'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftClone: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        copyRows: v.pipe(
          v.boolean(),
          v.description('Specifies whether to copy the rows during clone'),
          v.metadata({ examples: [null] }),
        ),
        isHubspotDefined: v.pipe(
          v.boolean(),
          v.description('Indicates whether the table is defined by HubSpot.'),
          v.metadata({ examples: [null] }),
        ),
        newLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The new label for the cloned table'),
            v.metadata({ examples: [null] }),
          ),
        ),
        newName: v.optional(
          v.pipe(
            v.string(),
            v.description('The new name for the cloned table'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameDraftExport: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        format: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftImport: t.procedure
    .input(v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(ImportResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftPublish: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeForeignIds: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftReset: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeForeignIds: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameExport: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        format: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRows: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRows: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        childTableId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Specifies the value for the column child table id'),
          v.metadata({ examples: [null] }),
        ),
        displayIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index position for displaying the row within the table.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        values: v.pipe(
          v.record(v.string(), VariantSchema),
          v.description('List of key value pairs with the column name and column value'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsBatchRead: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the batch input values. Each item in the array is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsDraft: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchClone: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(HubDbTableRowBatchCloneRequestSchema),
          v.description(
            'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreate: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(HubDbTableRowV3RequestSchema),
          v.description(
            'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurge: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the batch input values. Each item in the array is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3WithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchRead: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the batch input values. Each item in the array is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplace: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(HubDbTableRowV3BatchUpdateRequestSchema),
          v.description(
            'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdate: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(HubDbTableRowV3BatchUpdateRequestSchema),
          v.description(
            'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowId: t.procedure
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        childTableId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Specifies the value for the column child table id'),
          v.metadata({ examples: [null] }),
        ),
        displayIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index position for displaying the row within the table.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        values: v.pipe(
          v.record(v.string(), VariantSchema),
          v.description('List of key value pairs with the column name and column value'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        childTableId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Specifies the value for the column child table id'),
          v.metadata({ examples: [null] }),
        ),
        displayIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index position for displaying the row within the table.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        values: v.pipe(
          v.record(v.string(), VariantSchema),
          v.description('List of key value pairs with the column name and column value'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftClone: t.procedure
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameUnpublish: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeForeignIds: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionId: t.procedure
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        versionId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
