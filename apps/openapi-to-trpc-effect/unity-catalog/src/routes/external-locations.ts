import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateExternalLocationSchema,
  ExternalLocationInfoSchema,
  ListExternalLocationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const externalLocationsRouter = t.router({
  getExternalLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListExternalLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalLocations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExternalLocationSchema))
    .output(Schema.toStandardSchemaV1(ExternalLocationInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalLocationsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalLocationInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalLocationsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalLocationsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path URL of the external location.' }),
          ),
          credential_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-provided free-form text description.' }),
          ),
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username of the new owner. The user must already exist.',
            }),
          ),
          new_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the external location.' }),
          ),
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Force the url change even if the external location is in use.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalLocationInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
