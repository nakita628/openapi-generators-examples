import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EqlTypesEqlSearchResponseBaseSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIdSchema,
} from '../components'

const t = initTRPC.create()

export const eqlRouter = t.router({
  getEqlSearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          keep_alive: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5d'))),
          wait_for_completion_timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EqlTypesEqlSearchResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEqlSearchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEqlSearchStatusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema.annotate({ description: 'Identifier for the search.' }),
          is_partial: Schema.Boolean.annotate({
            description:
              'If true, the search request is still executing. If false, the search is completed.',
          }),
          is_running: Schema.Boolean.annotate({
            description:
              'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
          }),
          start_time_in_millis: Schema.optionalKey(
            TypesEpochTimeUnitMillisSchema.annotate({
              description:
                'For a running search shows a timestamp when the eql search started, in milliseconds since the Unix epoch.',
            }),
          ),
          expiration_time_in_millis: Schema.optionalKey(
            TypesEpochTimeUnitMillisSchema.annotate({
              description:
                'Shows a timestamp when the eql search will be expired, in milliseconds since the Unix epoch. When this time is reached, the search and its results are deleted, even if the search is still ongoing.',
            }),
          ),
          completion_status: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'For a completed search shows the http status code of the completed search.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
