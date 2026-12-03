import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EnterpriseBaseSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarriersSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarriersRouter = t.router({
  getShieldInformationBarriersShieldInformationBarrierId: t.procedure
    .input(z.object({ shield_information_barrier_id: z.string() }))
    .output(ShieldInformationBarrierSchema)
    .query(() => {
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
    .output(ShieldInformationBarriersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriers: t.procedure
    .input(
      z.object({
        enterprise: EnterpriseBaseSchema.meta({
          description: 'The `type` and `id` of enterprise this barrier is under.',
        }),
      }),
    )
    .output(ShieldInformationBarrierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
