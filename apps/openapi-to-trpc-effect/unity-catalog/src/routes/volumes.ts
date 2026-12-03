import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateVolumeRequestContentSchema,
  ListVolumesResponseContentSchema,
  VolumeInfoSchema,
} from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.String,
          schema_name: Schema.String,
          max_results: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(10000)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVolumesResponseContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVolumeRequestContentSchema))
    .output(Schema.toStandardSchemaV1(VolumeInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVolumesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username of the new owner. The user must already exist.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({ description: 'The comment attached to the volume' }),
          ),
          new_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the volume.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
