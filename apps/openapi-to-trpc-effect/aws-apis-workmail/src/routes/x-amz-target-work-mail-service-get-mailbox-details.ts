import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMailboxDetailsRequestSchema, GetMailboxDetailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetMailboxDetailsRouter = t.router({
  postXAmzTargetWorkMailServiceGetMailboxDetails: t.procedure
    .input(Schema.toStandardSchemaV1(GetMailboxDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMailboxDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
