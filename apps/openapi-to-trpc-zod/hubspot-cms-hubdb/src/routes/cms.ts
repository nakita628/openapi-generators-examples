import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        contentType: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        contentType: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalHubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrName: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        includeForeignIds: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrName: t.procedure
    .input(z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameDraft: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        includeForeignIds: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsHubdb202609TablesTableIdOrNameDraft: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        includeForeignIds: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        allowChildTables: z
          .boolean()
          .meta({ description: 'Specifies whether child tables can be created', examples: [null] }),
        allowPublicApiAccess: z
          .boolean()
          .meta({
            description: 'Specifies whether the table can be read by public without authorization',
            examples: [null],
          }),
        columns: z
          .array(ColumnRequestSchema)
          .meta({ description: 'List of columns in the table', examples: [null] }),
        dynamicMetaTags: z
          .record(z.string(), z.int32().meta({ examples: [null] }))
          .meta({
            description:
              'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
            examples: [null],
          }),
        enableChildTablePages: z
          .boolean()
          .meta({
            description: 'Specifies creation of multi-level dynamic pages using child tables',
            examples: [null],
          }),
        label: z.string().meta({ description: 'Label of the table', examples: [null] }),
        name: z.string().meta({ description: 'Name of the table', examples: [null] }),
        useForPages: z
          .boolean()
          .meta({
            description: 'Specifies whether the table can be used for creation of dynamic pages',
            examples: [null],
          }),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftClone: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        copyRows: z
          .boolean()
          .meta({
            description: 'Specifies whether to copy the rows during clone',
            examples: [null],
          }),
        isHubspotDefined: z
          .boolean()
          .meta({
            description: 'Indicates whether the table is defined by HubSpot.',
            examples: [null],
          }),
        newLabel: z
          .string()
          .meta({ description: 'The new label for the cloned table', examples: [null] })
          .exactOptional(),
        newName: z
          .string()
          .meta({ description: 'The new name for the cloned table', examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameDraftExport: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        format: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftImport: t.procedure
    .input(z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }))
    .output(ImportResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftPublish: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        includeForeignIds: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftReset: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        includeForeignIds: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameExport: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        format: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRows: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRows: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        childTableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Specifies the value for the column child table id',
            examples: [null],
          }),
        displayIndex: z
          .int32()
          .meta({
            description: 'The index position for displaying the row within the table.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            examples: [null],
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            examples: [null],
          })
          .exactOptional(),
        values: z
          .record(z.string(), VariantSchema)
          .meta({
            description: 'List of key value pairs with the column name and column value',
            examples: [null],
          }),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsBatchRead: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        inputs: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the batch input values. Each item in the array is a string.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsDraft: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchClone: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        inputs: z
          .array(HubDbTableRowBatchCloneRequestSchema)
          .meta({
            description:
              'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreate: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        inputs: z
          .array(HubDbTableRowV3RequestSchema)
          .meta({
            description:
              'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurge: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        inputs: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the batch input values. Each item in the array is a string.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseHubDbTableRowV3WithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchRead: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        inputs: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the batch input values. Each item in the array is a string.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplace: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        inputs: z
          .array(HubDbTableRowV3BatchUpdateRequestSchema)
          .meta({
            description:
              'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdate: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        inputs: z
          .array(HubDbTableRowV3BatchUpdateRequestSchema)
          .meta({
            description:
              'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowId: t.procedure
    .input(
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
        childTableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Specifies the value for the column child table id',
            examples: [null],
          }),
        displayIndex: z
          .int32()
          .meta({
            description: 'The index position for displaying the row within the table.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            examples: [null],
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            examples: [null],
          })
          .exactOptional(),
        values: z
          .record(z.string(), VariantSchema)
          .meta({
            description: 'List of key value pairs with the column name and column value',
            examples: [null],
          }),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
        childTableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Specifies the value for the column child table id',
            examples: [null],
          }),
        displayIndex: z
          .int32()
          .meta({
            description: 'The index position for displaying the row within the table.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            examples: [null],
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            examples: [null],
          })
          .exactOptional(),
        values: z
          .record(z.string(), VariantSchema)
          .meta({
            description: 'List of key value pairs with the column name and column value',
            examples: [null],
          }),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftClone: t.procedure
    .input(
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameUnpublish: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        includeForeignIds: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionId: t.procedure
    .input(
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        versionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
