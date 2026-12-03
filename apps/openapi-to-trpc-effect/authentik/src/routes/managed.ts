import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BlueprintFileSchema,
  BlueprintImportResultSchema,
  BlueprintInstanceRequestSchema,
  BlueprintInstanceSchema,
  PaginatedBlueprintInstanceListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const managedRouter = t.router({
  getManagedBlueprints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedBlueprintInstanceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedBlueprints: t.procedure
    .input(Schema.toStandardSchemaV1(BlueprintInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(BlueprintInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsInstanceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlueprintInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagedBlueprintsInstanceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          context: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          enabled: Schema.optionalKey(Schema.Boolean),
          content: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlueprintInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagedBlueprintsInstanceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagedBlueprintsInstanceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          context: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          enabled: Schema.optionalKey(Schema.Boolean),
          content: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlueprintInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedBlueprintsInstanceUuidApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlueprintInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsInstanceUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsAvailable: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BlueprintFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedBlueprintsImport: t.procedure
    .output(Schema.toStandardSchemaV1(BlueprintImportResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedBlueprintsValidate: t.procedure
    .output(Schema.toStandardSchemaV1(BlueprintImportResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
