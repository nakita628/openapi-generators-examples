import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DealerSchema } from '../components'

const t = initTRPC.create()

export const dealerRouter = t.router({
  getDealerCarUkId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        id: v.string(),
        provider: v.optional(v.boolean(), false),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerCarId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        id: v.string(),
        provider: v.optional(v.boolean(), false),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerHeavyEquipmentId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        id: v.string(),
        provider: v.optional(v.boolean(), false),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerMotorcycleId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        id: v.string(),
        provider: v.optional(v.boolean(), false),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerRvId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        id: v.string(),
        provider: v.optional(v.boolean(), false),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
