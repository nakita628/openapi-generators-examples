import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlocklistIdentifierSchema,
  BlocklistIdentifiersSchema,
  DeletedObjectSchema,
} from '../components'

const t = initTRPC.create()

export const blocklistIdentifiersRouter = t.router({
  getBlocklistIdentifiers: t.procedure.output(BlocklistIdentifiersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBlocklistIdentifiers: t.procedure
    .input(
      z.strictObject({
        identifier: z
          .string()
          .meta({
            description:
              'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          }),
      }),
    )
    .output(BlocklistIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlocklistIdentifiersIdentifierId: t.procedure
    .input(z.object({ identifier_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
