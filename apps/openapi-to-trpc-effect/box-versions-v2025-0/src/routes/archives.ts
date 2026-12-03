import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { ArchiveSchema, ArchivesSchema } from '../components'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArchivesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the archive.',
            jsonSchemaExamples: ['Some Archive'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the archive.',
              jsonSchemaExamples: ['This is an archive for important documents.'],
            }),
          ),
          storage_policy_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the storage policy that the archive is assigned to.',
              jsonSchemaExamples: ['100001'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArchiveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArchivesArchiveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archive_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the archive.',
              jsonSchemaExamples: ['Some Archive'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the archive.',
              jsonSchemaExamples: ['This is an archive for important documents.'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArchiveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesArchiveId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ archive_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
