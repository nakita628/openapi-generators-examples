import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllowlistIdentifierSchema, DeletedObjectSchema } from '../components'

const t = initTRPC.create()

export const allowlistIdentifiersRouter = t.router({
  getAllowlistIdentifiers: t.procedure
    .input(
      z.object({
        paginated: z.boolean().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(z.array(AllowlistIdentifierSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowlistIdentifiers: t.procedure
    .input(
      z.strictObject({
        identifier: z
          .string()
          .meta({
            description:
              'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          }),
        notify: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
          })
          .exactOptional(),
      }),
    )
    .output(AllowlistIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllowlistIdentifiersIdentifierId: t.procedure
    .input(z.object({ identifier_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
