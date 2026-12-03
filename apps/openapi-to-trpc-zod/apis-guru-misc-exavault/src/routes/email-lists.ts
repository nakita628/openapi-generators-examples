import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmailListCollectionResponseSchema,
  EmailListResponseSchema,
  EmptyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const emailListsRouter = t.router({
  getEmailLists: t.procedure
    .input(z.object({ include: z.string().exactOptional() }))
    .output(EmailListCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailLists: t.procedure
    .input(
      z.object({
        emails: z
          .array(z.string())
          .meta({
            description: 'Array of email addresses to include in the email list. ',
            examples: [['johns@example.com', 'jdoe@example.com']],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the email list. ', examples: ['My friends list'] }),
      }),
    )
    .output(EmailListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailListsId: t.procedure
    .input(z.object({ id: z.int(), include: z.string().exactOptional() }))
    .output(EmailListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailListsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailListsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        emails: z
          .array(z.string())
          .meta({
            description: 'Email addresses that replace existing list.',
            examples: [['yuk@example.com', 'jdoe@example.com']],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the email list.', examples: ['My friends list'] })
          .exactOptional(),
      }),
    )
    .output(EmailListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
