import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContactRequestSchema, ContactSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
        }),
      ),
    )
    .output(v.array(ContactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(ContactRequestSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')), body: ContactRequestSchema }))
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        consuming_account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
            ),
            v.metadata({ examples: ['2381982'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
            v.description('The email of the legal company entity.\n'),
            v.metadata({ examples: ['info@moon-peer.net'] }),
          ),
        ),
        external_ref: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
            v.description('Reference field, free to use for the API user.'),
            v.metadata({ examples: ['IX:Service:23042'] }),
          ),
        ),
        managing_account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
            ),
            v.metadata({ examples: ['238189294'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
            v.description('A name of a person or an organisation'),
            v.metadata({ examples: ['Some A. Name'] }),
          ),
        ),
        telephone: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
            v.description('The telephone number in E.164 Phone Number Formatting'),
            v.metadata({ examples: ['+442071838750'] }),
          ),
        ),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
