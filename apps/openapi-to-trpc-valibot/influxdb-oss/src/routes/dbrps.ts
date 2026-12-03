import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DBRPCreateSchema, DBRPGetSchema, DBRPSchema, DBRPsSchema } from '../components'

const t = initTRPC.create()

export const dbrpsRouter = t.router({
  getDbrps: t.procedure
    .input(
      v.partial(
        v.object({
          orgID: v.string(),
          org: v.string(),
          id: v.string(),
          bucketID: v.string(),
          default: v.boolean(),
          db: v.string(),
          rp: v.string(),
        }),
      ),
    )
    .output(DBRPsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbrps: t.procedure
    .input(DBRPCreateSchema)
    .output(DBRPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbrpsDbrpID: t.procedure
    .input(
      v.object({ orgID: v.optional(v.string()), org: v.optional(v.string()), dbrpID: v.string() }),
    )
    .output(DBRPGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbrpsDbrpID: t.procedure
    .input(
      v.object({ orgID: v.optional(v.string()), org: v.optional(v.string()), dbrpID: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDbrpsDbrpID: t.procedure
    .input(
      v.object({
        orgID: v.optional(v.string()),
        org: v.optional(v.string()),
        dbrpID: v.string(),
        retention_policy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
            ),
          ),
        ),
        default: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
            ),
          ),
        ),
      }),
    )
    .output(DBRPGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
