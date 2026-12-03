import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShieldInformationBarrierSchema } from '../components'

const t = initTRPC.create()

export const shieldInformationBarriersRouter = t.router({
  getShieldInformationBarriers: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        entries: z.array(ShieldInformationBarrierSchema).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriers: t.procedure
    .input(ShieldInformationBarrierSchema)
    .output(ShieldInformationBarrierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriersChangeStatus: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the shield information barrier.',
            examples: ['1910967'],
          }),
        status: z
          .enum(['pending', 'disabled'])
          .meta({
            description: 'The desired status for the shield information barrier.',
            examples: ['pending'],
          }),
      }),
    )
    .output(ShieldInformationBarrierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarriersShieldInformationBarrierId: t.procedure
    .input(z.object({ shield_information_barrier_id: z.string() }))
    .output(ShieldInformationBarrierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
