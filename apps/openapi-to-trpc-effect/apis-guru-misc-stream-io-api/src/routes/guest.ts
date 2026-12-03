import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GuestRequestSchema, GuestResponseSchema } from '../components'

const t = initTRPC.create()

export const guestRouter = t.router({
  postGuest: t.procedure
    .input(Schema.toStandardSchemaV1(GuestRequestSchema))
    .output(Schema.toStandardSchemaV1(GuestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
