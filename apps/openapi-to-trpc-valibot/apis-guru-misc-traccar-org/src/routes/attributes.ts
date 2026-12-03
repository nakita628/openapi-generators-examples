import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttributeSchema } from '../components'

const t = initTRPC.create()

export const attributesRouter = t.router({
  getAttributesComputed: t.procedure
    .input(
      v.partial(
        v.object({
          all: v.boolean(),
          userId: v.pipe(v.number(), v.integer()),
          deviceId: v.pipe(v.number(), v.integer()),
          groupId: v.pipe(v.number(), v.integer()),
          refresh: v.boolean(),
        }),
      ),
    )
    .output(v.array(AttributeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesComputed: t.procedure
    .input(AttributeSchema)
    .output(AttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttributesComputedId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        attribute: v.optional(v.string()),
        description: v.optional(v.string()),
        expression: v.optional(v.string()),
        type: v.optional(v.pipe(v.string(), v.description('String|Number|Boolean'))),
      }),
    )
    .output(AttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributesComputedId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
