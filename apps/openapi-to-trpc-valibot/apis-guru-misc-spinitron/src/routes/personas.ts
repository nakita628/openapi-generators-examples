import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BaseIndexResponseSchema, PersonaSchema } from '../components'

const t = initTRPC.create()

export const personasRouter = t.router({
  getPersonas: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        fields: v.optional(v.array(v.string())),
        expand: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.intersect([
        BaseIndexResponseSchema,
        v.partial(v.object({ items: v.array(PersonaSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonasId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        fields: v.optional(v.array(v.string())),
        expand: v.optional(v.array(v.string())),
      }),
    )
    .output(PersonaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
