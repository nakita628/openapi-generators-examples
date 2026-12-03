import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.strictObject({
        identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          ),
        ),
      }),
    )
    .output(BlocklistIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlocklistIdentifiersIdentifierId: t.procedure
    .input(v.object({ identifier_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
