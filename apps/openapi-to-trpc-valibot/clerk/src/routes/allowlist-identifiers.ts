import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllowlistIdentifierSchema, DeletedObjectSchema } from '../components'

const t = initTRPC.create()

export const allowlistIdentifiersRouter = t.router({
  getAllowlistIdentifiers: t.procedure
    .input(
      v.object({
        paginated: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(v.array(AllowlistIdentifierSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowlistIdentifiers: t.procedure
    .input(
      v.strictObject({
        identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          ),
        ),
        notify: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
          ),
        ),
      }),
    )
    .output(AllowlistIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllowlistIdentifiersIdentifierId: t.procedure
    .input(v.object({ identifier_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
