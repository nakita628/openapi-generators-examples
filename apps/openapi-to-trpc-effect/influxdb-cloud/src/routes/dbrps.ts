import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DBRPCreateSchema, DBRPGetSchema, DBRPSchema, DBRPsSchema } from '../components'

const t = initTRPC.create()

export const dbrpsRouter = t.router({
  getDbrps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          bucketID: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          db: Schema.optionalKey(Schema.String),
          rp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DBRPsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbrps: t.procedure
    .input(Schema.toStandardSchemaV1(DBRPCreateSchema))
    .output(Schema.toStandardSchemaV1(DBRPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbrpsDbrpID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          dbrpID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DBRPGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbrpsDbrpID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          dbrpID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDbrpsDbrpID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          dbrpID: Schema.String,
          retention_policy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
            }),
          ),
          default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DBRPGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
