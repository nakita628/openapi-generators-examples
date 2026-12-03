import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MacAddressRequestSchema, MacAddressSchema } from '../components'

const t = initTRPC.create()

export const macsRouter = t.router({
  getMacs: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        managing_account: z.string().exactOptional(),
        consuming_account: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        network_service_config: z.string().exactOptional(),
        address: z.string().exactOptional(),
        assigned_at: z.string().exactOptional(),
        valid_not_before: z.string().exactOptional(),
        valid_not_after: z.string().exactOptional(),
      }),
    )
    .output(z.array(MacAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMacs: t.procedure
    .input(MacAddressRequestSchema)
    .output(MacAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMacsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(MacAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMacsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(MacAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
