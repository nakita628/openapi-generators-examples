import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphSchemaExtensionCollectionResponseSchema,
  MicrosoftGraphSchemaExtensionSchema,
} from '../components'

const t = initTRPC.create()

export const schemaExtensionsRouter = t.router({
  getSchemaExtensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'description',
                'description desc',
                'owner',
                'owner desc',
                'properties',
                'properties desc',
                'status',
                'status desc',
                'targetTypes',
                'targetTypes desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'owner',
                'properties',
                'status',
                'targetTypes',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSchemaExtensionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemaExtensions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSchemaExtensionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSchemaExtensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaExtensionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaExtensionsSchemaExtensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'schemaExtension-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'owner',
                'properties',
                'status',
                'targetTypes',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSchemaExtensionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemaExtensionsSchemaExtensionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'schemaExtension-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemaExtensionsSchemaExtensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'schemaExtension-id': Schema.String,
          body: MicrosoftGraphSchemaExtensionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSchemaExtensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
