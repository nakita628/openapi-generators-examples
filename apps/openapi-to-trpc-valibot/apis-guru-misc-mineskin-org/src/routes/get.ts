import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PartialSkinInfoSchema, SkinInfoSchema } from '../components'

const t = initTRPC.create()

export const getRouter = t.router({
  getGetDelay: t.procedure
    .output(
      v.partial(
        v.object({
          delay: v.pipe(v.number(), v.integer()),
          next: v.pipe(v.number(), v.integer()),
          nextRelative: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetIdId: t.procedure
    .input(v.object({ id: v.number() }))
    .output(SkinInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetListPage: t.procedure
    .input(v.object({ page: v.number() }))
    .output(
      v.object({
        filter: v.optional(v.string()),
        page: v.partial(
          v.object({
            amount: v.pipe(v.number(), v.integer()),
            index: v.pipe(v.number(), v.integer()),
            total: v.pipe(v.number(), v.integer()),
          }),
        ),
        skins: v.array(PartialSkinInfoSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetUuidUuid: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SkinInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
