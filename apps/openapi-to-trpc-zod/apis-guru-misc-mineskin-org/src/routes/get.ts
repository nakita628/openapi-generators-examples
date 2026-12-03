import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PartialSkinInfoSchema, SkinInfoSchema } from '../components'

const t = initTRPC.create()

export const getRouter = t.router({
  getGetDelay: t.procedure
    .output(
      z.object({
        delay: z.int().exactOptional(),
        next: z.int().exactOptional(),
        nextRelative: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetIdId: t.procedure
    .input(z.object({ id: z.number() }))
    .output(SkinInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetListPage: t.procedure
    .input(z.object({ page: z.number() }))
    .output(
      z.object({
        filter: z.string().exactOptional(),
        page: z.object({
          amount: z.int().exactOptional(),
          index: z.int().exactOptional(),
          total: z.int().exactOptional(),
        }),
        skins: z.array(PartialSkinInfoSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetUuidUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(SkinInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
