import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CustomTypeResponseSchema, NextPageSchema } from '../components'

const t = initTRPC.create()

export const customTypesRouter = t.router({
  getCustomTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'asana_created_type_identifier',
                'name',
                'offset',
                'path',
                'status_options',
                'status_options.color',
                'status_options.completion_state',
                'status_options.enabled',
                'status_options.name',
                'uri',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CustomTypeResponseSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTypesCustomTypeGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_type_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'asana_created_type_identifier',
                'name',
                'status_options',
                'status_options.color',
                'status_options.completion_state',
                'status_options.enabled',
                'status_options.name',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CustomTypeResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
