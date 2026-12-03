import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DBRPSchema, DBRPsSchema, LinksSchema } from '../components'

const t = initTRPC.create()

export const dbrpsRouter = t.router({
  getDbrps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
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
    .input(Schema.toStandardSchemaV1(DBRPSchema))
    .output(Schema.toStandardSchemaV1(DBRPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbrpsDbrpID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String, dbrpID: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DBRPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbrpsDbrpID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String, dbrpID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDbrpsDbrpID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          dbrpID: Schema.String,
          database: Schema.optionalKey(
            Schema.String.annotate({ description: 'InfluxDB v1 database' }),
          ),
          default: Schema.optionalKey(Schema.Boolean),
          links: Schema.optionalKey(LinksSchema),
          retention_policy: Schema.optionalKey(
            Schema.String.annotate({ description: 'InfluxDB v1 retention policy' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DBRPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
