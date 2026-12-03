import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PublicKeyEntitySchema } from '../components'

const t = initTRPC.create()

export const publicKeysRouter = t.router({
  getPublicKeys: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(PublicKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicKeys: t.procedure.output(PublicKeyEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPublicKeysId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(PublicKeyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicKeysId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublicKeysId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(PublicKeyEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
