import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BulkIdResponseDtoSchema,
  TagBulkAssetsDtoSchema,
  TagBulkAssetsResponseDtoSchema,
  TagCreateDtoSchema,
  TagResponseDtoSchema,
  TagUpsertDtoSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTags: t.procedure
    .input(Schema.toStandardSchemaV1(TagUpsertDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(TagResponseDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(Schema.toStandardSchemaV1(TagCreateDtoSchema))
    .output(Schema.toStandardSchemaV1(TagResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagsAssets: t.procedure
    .input(Schema.toStandardSchemaV1(TagBulkAssetsDtoSchema))
    .output(Schema.toStandardSchemaV1(TagBulkAssetsResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          color: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/,
                ),
              ),
            ).annotate({ description: 'Tag color (hex)' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\/]*$/)).annotate({ description: 'Tag name' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagsIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ids: Schema.Array(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ).annotate({ description: 'IDs to process' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BulkIdResponseDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ids: Schema.Array(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ).annotate({ description: 'IDs to process' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BulkIdResponseDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
