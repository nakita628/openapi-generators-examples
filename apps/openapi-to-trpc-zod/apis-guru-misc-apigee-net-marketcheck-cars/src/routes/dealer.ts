import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DealerSchema } from '../components'

const t = initTRPC.create()

export const dealerRouter = t.router({
  getDealerCarUkId: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        id: z.string(),
        provider: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerCarId: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        id: z.string(),
        provider: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerHeavyEquipmentId: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        id: z.string(),
        provider: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerMotorcycleId: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        id: z.string(),
        provider: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerRvId: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        id: z.string(),
        provider: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
