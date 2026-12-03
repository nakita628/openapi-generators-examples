import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DBRPCreateSchema, DBRPGetSchema, DBRPSchema, DBRPsSchema } from '../components'

const t = initTRPC.create()

export const dbrpsRouter = t.router({
  getDbrps: t.procedure
    .input(
      z.object({
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        id: z.string().exactOptional(),
        bucketID: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        db: z.string().exactOptional(),
        rp: z.string().exactOptional(),
      }),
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
      z.object({
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        dbrpID: z.string(),
      }),
    )
    .output(DBRPGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbrpsDbrpID: t.procedure
    .input(
      z.object({
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        dbrpID: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDbrpsDbrpID: t.procedure
    .input(
      z.object({
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        dbrpID: z.string(),
        retention_policy: z
          .string()
          .meta({
            description:
              'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
          })
          .exactOptional(),
        default: z
          .boolean()
          .meta({
            description:
              "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
          })
          .exactOptional(),
      }),
    )
    .output(DBRPGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
