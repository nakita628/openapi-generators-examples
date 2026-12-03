import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContactRequestSchema, ContactSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        managing_account: z.string().exactOptional(),
        consuming_account: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
      }),
    )
    .output(z.array(ContactSchema))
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
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }), body: ContactRequestSchema }))
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        consuming_account: z
          .string()
          .meta({
            description:
              'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
            examples: ['2381982'],
          })
          .exactOptional(),
        email: z
          .string()
          .max(80)
          .nullable()
          .meta({
            description: 'The email of the legal company entity.\n',
            examples: ['info@moon-peer.net'],
          })
          .exactOptional(),
        external_ref: z
          .string()
          .max(128)
          .nullable()
          .meta({
            description: 'Reference field, free to use for the API user.',
            examples: ['IX:Service:23042'],
          })
          .exactOptional(),
        managing_account: z
          .string()
          .meta({
            description:
              'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
            examples: ['238189294'],
          })
          .exactOptional(),
        name: z
          .string()
          .max(128)
          .nullable()
          .meta({
            description: 'A name of a person or an organisation',
            examples: ['Some A. Name'],
          })
          .exactOptional(),
        telephone: z
          .string()
          .max(40)
          .nullable()
          .meta({
            description: 'The telephone number in E.164 Phone Number Formatting',
            examples: ['+442071838750'],
          })
          .exactOptional(),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
