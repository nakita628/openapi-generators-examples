import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EnterpriseBaseSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarriersSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarriersRouter = t.router({
  getShieldInformationBarriersShieldInformationBarrierId: t.procedure
    .input(v.object({ shield_information_barrier_id: v.string() }))
    .output(ShieldInformationBarrierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriersChangeStatus: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the shield information barrier.'),
          v.metadata({ examples: ['1910967'] }),
        ),
        status: v.pipe(
          v.picklist(['pending', 'disabled']),
          v.description('The desired status for the shield information barrier.'),
          v.metadata({ examples: ['pending'] }),
        ),
      }),
    )
    .output(ShieldInformationBarrierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarriers: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(ShieldInformationBarriersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriers: t.procedure
    .input(
      v.object({
        enterprise: v.pipe(
          EnterpriseBaseSchema,
          v.description('The `type` and `id` of enterprise this barrier is under.'),
        ),
      }),
    )
    .output(ShieldInformationBarrierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
