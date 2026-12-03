import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateManagedAccountRequestSchema,
  ManagedAccountSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const managedAccountsRouter = t.router({
  getManagedAccounts: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[email][contains]': v.optional(v.string(), 'null'),
        'filter[email][eq]': v.optional(v.string(), 'null'),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'email']), 'created_at'),
          v.metadata({ examples: ['email'] }),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(ManagedAccountSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccounts: t.procedure
    .input(CreateManagedAccountRequestSchema)
    .output(v.partial(v.object({ data: ManagedAccountSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedAccountsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ManagedAccountSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccountsIdActionsDisable: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ManagedAccountSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccountsIdActionsEnable: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ManagedAccountSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
