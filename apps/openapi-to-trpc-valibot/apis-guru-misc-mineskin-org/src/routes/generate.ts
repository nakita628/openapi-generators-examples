import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenerateOptionsSchema, SkinInfoSchema } from '../components'

const t = initTRPC.create()

export const generateRouter = t.router({
  postGenerateUpload: t.procedure
    .output(
      v.intersect([
        SkinInfoSchema,
        v.partial(
          v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenerateUrl: t.procedure
    .input(v.intersect([GenerateOptionsSchema, v.partial(v.object({ url: v.string() }))]))
    .output(
      v.intersect([
        SkinInfoSchema,
        v.partial(
          v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenerateUser: t.procedure
    .input(
      v.intersect([
        GenerateOptionsSchema,
        v.partial(v.object({ uuid: v.pipe(v.string(), v.minCodePoints(32), v.maxCodePoints(36)) })),
      ]),
    )
    .output(
      v.intersect([
        SkinInfoSchema,
        v.partial(
          v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
