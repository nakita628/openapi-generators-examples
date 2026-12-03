import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SenderIDSchema, SenderIdRequestSchema } from '../components'

const t = initTRPC.create()

export const sendersRouter = t.router({
  getSenders: t.procedure
    .output(z.object({ result: z.array(SenderIDSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSenders: t.procedure
    .input(
      z
        .intersection(
          SenderIdRequestSchema,
          z
            .looseObject({
              from: z
                .looseObject({})
                .refine((val) => ['email'].every((key) => key in val))
                .exactOptional(),
              reply_to: z
                .looseObject({})
                .refine((val) => ['email'].every((key) => key in val))
                .exactOptional(),
            })
            .refine((val) => ['nickname', 'address', 'city', 'country'].every((key) => key in val)),
        )
        .meta({
          examples: [
            {
              address: '123 Elm St.',
              address_2: 'Apt. 456',
              city: 'Denver',
              country: 'United States',
              from: { email: 'from@example.com', name: 'Example INC' },
              nickname: 'My Sender ID',
              reply_to: { email: 'replyto@example.com', name: 'Example INC' },
              state: 'Colorado',
              zip: '80202',
            },
          ],
        }),
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersSenderId: t.procedure
    .input(z.object({ sender_id: z.int() }))
    .output(SenderIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersSenderId: t.procedure
    .input(z.object({ sender_id: z.int() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSendersSenderId: t.procedure
    .input(
      z.object({
        sender_id: z.int(),
        address: z
          .string()
          .meta({ description: 'The physical address of the sender identity.' })
          .exactOptional(),
        address_2: z
          .string()
          .meta({ description: 'Additional sender identity address information.' })
          .exactOptional(),
        city: z.string().meta({ description: 'The city of the sender identity.' }).exactOptional(),
        country: z
          .string()
          .meta({ description: 'The country of the sender identity.' })
          .exactOptional(),
        from: z
          .object({
            email: z
              .string()
              .meta({
                description: 'The email address from which your recipient will receive emails.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The name appended to the from email field. Typically your name or company name.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        nickname: z
          .string()
          .meta({ description: 'A nickname for the sender identity. Not used for sending.' })
          .exactOptional(),
        reply_to: z
          .object({
            email: z
              .string()
              .meta({ description: 'The email address to which your recipient will reply.' })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The name appended to the reply to email field. Typically your name or company name.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'The state of the sender identity.' })
          .exactOptional(),
        zip: z
          .string()
          .meta({ description: 'The zipcode of the sender identity.' })
          .exactOptional(),
      }),
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersSenderIdResendVerification: t.procedure
    .input(z.object({ sender_id: z.int() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
