import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  DocumentSplitCreateRequestSchema,
  DocumentSplitCreateResponseSchema,
  DocumentSplitSchema,
  DocumentSplitsSchema,
} from '../components'

const t = initTRPC.create()

export const documentSplitsRouter = t.router({
  getDocumentSplits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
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
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSplitsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentSplits: t.procedure
    .input(Schema.toStandardSchemaV1(DocumentSplitCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DocumentSplitCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentSplitsDocumentSplitId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document_split_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DocumentSplitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
