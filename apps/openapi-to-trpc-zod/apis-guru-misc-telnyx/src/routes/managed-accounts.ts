import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateManagedAccountRequestSchema,
  ManagedAccountSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const managedAccountsRouter = t.router({
  getManagedAccounts: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[email][contains]': z.string().default('null').exactOptional(),
        'filter[email][eq]': z.string().default('null').exactOptional(),
        sort: z
          .enum(['created_at', 'email'])
          .default('created_at')
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ManagedAccountSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccounts: t.procedure
    .input(CreateManagedAccountRequestSchema)
    .output(z.object({ data: ManagedAccountSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedAccountsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ManagedAccountSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccountsIdActionsDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ManagedAccountSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccountsIdActionsEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ManagedAccountSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
