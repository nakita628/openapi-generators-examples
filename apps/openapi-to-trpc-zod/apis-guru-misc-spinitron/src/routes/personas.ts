import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BaseIndexResponseSchema, PersonaSchema } from '../components'

const t = initTRPC.create()

export const personasRouter = t.router({
  getPersonas: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        count: z.int().min(1).default(20).exactOptional(),
        page: z.int().min(1).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseIndexResponseSchema,
        z.object({ items: z.array(PersonaSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonasId: t.procedure
    .input(
      z.object({
        id: z.int(),
        fields: z.array(z.string()).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PersonaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
