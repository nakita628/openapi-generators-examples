import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountSchema, AccountsSchema, AttachmentsSchema } from '../components'

const t = initTRPC.create()

export const AccountsRouter = t.router({
  getAccounts: t.procedure
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccounts: t.procedure
    .input(AccountSchema)
    .output(AccountsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountID: t.procedure
    .input(z.object({ AccountID: z.uuid() }))
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountID: t.procedure
    .input(z.object({ AccountID: z.uuid(), Accounts: z.array(AccountSchema).exactOptional() }))
    .output(AccountsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountID: t.procedure
    .input(z.object({ AccountID: z.uuid() }))
    .output(AccountsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachments: t.procedure
    .input(z.object({ AccountID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ AccountID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachmentsFileName: t.procedure
    .input(z.object({ AccountID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIDAttachmentsFileName: t.procedure
    .input(z.object({ AccountID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIDAttachmentsFileName: t.procedure
    .input(z.object({ AccountID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
