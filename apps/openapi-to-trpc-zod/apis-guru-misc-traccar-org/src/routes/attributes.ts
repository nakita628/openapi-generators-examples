import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttributeSchema } from '../components'

const t = initTRPC.create()

export const attributesRouter = t.router({
  getAttributesComputed: t.procedure
    .input(
      z.object({
        all: z.boolean().exactOptional(),
        userId: z.int().exactOptional(),
        deviceId: z.int().exactOptional(),
        groupId: z.int().exactOptional(),
        refresh: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(AttributeSchema))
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
      z.object({
        id: z.int(),
        attribute: z.string().exactOptional(),
        description: z.string().exactOptional(),
        expression: z.string().exactOptional(),
        type: z.string().meta({ description: 'String|Number|Boolean' }).exactOptional(),
      }),
    )
    .output(AttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributesComputedId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
