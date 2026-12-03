import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmailListCollectionResponseSchema,
  EmailListResponseSchema,
  EmptyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const emailListsRouter = t.router({
  getEmailLists: t.procedure
    .input(v.partial(v.object({ include: v.string() })))
    .output(EmailListCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailLists: t.procedure
    .input(
      v.object({
        emails: v.pipe(
          v.array(v.string()),
          v.description('Array of email addresses to include in the email list. '),
          v.metadata({ examples: [['johns@example.com', 'jdoe@example.com']] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the email list. '),
          v.metadata({ examples: ['My friends list'] }),
        ),
      }),
    )
    .output(EmailListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailListsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), include: v.optional(v.string()) }))
    .output(EmailListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailListsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailListsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        emails: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Email addresses that replace existing list.'),
            v.metadata({ examples: [['yuk@example.com', 'jdoe@example.com']] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the email list.'),
            v.metadata({ examples: ['My friends list'] }),
          ),
        ),
      }),
    )
    .output(EmailListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
