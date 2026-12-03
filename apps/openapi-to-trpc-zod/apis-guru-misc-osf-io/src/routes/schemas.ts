import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const schemasRouter = t.router({
  getSchemasRegistrations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSchemasRegistrationsRegistrationSchemaId: t.procedure
    .input(z.object({ registration_schema_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
