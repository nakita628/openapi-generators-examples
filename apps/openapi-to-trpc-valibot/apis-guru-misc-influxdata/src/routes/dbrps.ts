import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DBRPSchema, DBRPsSchema, LinksSchema } from '../components'

const t = initTRPC.create()

export const dbrpsRouter = t.router({
  getDbrps: t.procedure
    .input(
      v.object({
        orgID: v.string(),
        id: v.optional(v.string()),
        bucketID: v.optional(v.string()),
        default: v.optional(v.boolean()),
        db: v.optional(v.string()),
        rp: v.optional(v.string()),
      }),
    )
    .output(DBRPsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbrps: t.procedure
    .input(DBRPSchema)
    .output(DBRPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbrpsDbrpID: t.procedure
    .input(v.object({ orgID: v.string(), dbrpID: v.string() }))
    .output(DBRPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbrpsDbrpID: t.procedure
    .input(v.object({ orgID: v.string(), dbrpID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDbrpsDbrpID: t.procedure
    .input(
      v.object({
        orgID: v.string(),
        dbrpID: v.string(),
        database: v.optional(v.pipe(v.string(), v.description('InfluxDB v1 database'))),
        default: v.optional(v.boolean()),
        links: v.optional(LinksSchema),
        retention_policy: v.optional(
          v.pipe(v.string(), v.description('InfluxDB v1 retention policy')),
        ),
      }),
    )
    .output(DBRPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
