import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListResourceProfileArtifactsResponseSchema,
  ListResourceProfileDetectionsResponseSchema,
  SuppressDataIdentifierSchema,
  UpdateResourceProfileDetectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourceProfilesRouter = t.router({
  getResourceProfilesArtifactsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ nextToken: Schema.optionalKey(Schema.String), resourceArn: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResourceProfileArtifactsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourceProfilesDetectionsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          resourceArn: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResourceProfileDetectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourceProfilesDetectionsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String,
          suppressDataIdentifiers: Schema.optionalKey(
            Schema.Array(SuppressDataIdentifierSchema).annotate({
              description:
                "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateResourceProfileDetectionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
