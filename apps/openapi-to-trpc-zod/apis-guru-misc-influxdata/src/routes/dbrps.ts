import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DBRPSchema, DBRPsSchema, LinksSchema } from '../components'

const t = initTRPC.create()

export const dbrpsRouter = t.router({
  getDbrps: t.procedure
    .input(
      z.object({
        orgID: z.string(),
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
    .input(DBRPSchema)
    .output(DBRPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbrpsDbrpID: t.procedure
    .input(z.object({ orgID: z.string(), dbrpID: z.string() }))
    .output(DBRPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbrpsDbrpID: t.procedure
    .input(z.object({ orgID: z.string(), dbrpID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDbrpsDbrpID: t.procedure
    .input(
      z.object({
        orgID: z.string(),
        dbrpID: z.string(),
        database: z.string().meta({ description: 'InfluxDB v1 database' }).exactOptional(),
        default: z.boolean().exactOptional(),
        links: LinksSchema.exactOptional(),
        retention_policy: z
          .string()
          .meta({ description: 'InfluxDB v1 retention policy' })
          .exactOptional(),
      }),
    )
    .output(DBRPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
