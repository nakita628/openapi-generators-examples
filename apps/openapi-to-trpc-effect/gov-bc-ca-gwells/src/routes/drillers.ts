import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PersonListSchema, PersonNameSchema } from '../components'

const t = initTRPC.create()

export const drillersRouter = t.router({
  getDrillers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrillersNames: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonNameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrillersPersonGuidFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ person_guid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          private: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          public: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
