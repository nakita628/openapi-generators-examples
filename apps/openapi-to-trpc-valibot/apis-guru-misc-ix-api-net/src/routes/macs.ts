import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MacAddressRequestSchema, MacAddressSchema } from '../components'

const t = initTRPC.create()

export const macsRouter = t.router({
  getMacs: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          network_service_config: v.string(),
          address: v.string(),
          assigned_at: v.string(),
          valid_not_before: v.string(),
          valid_not_after: v.string(),
        }),
      ),
    )
    .output(v.array(MacAddressSchema))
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
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MacAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMacsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MacAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
