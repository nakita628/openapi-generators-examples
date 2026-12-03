import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountDetailsSchema, AccountDetailsUpdateSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: AccountDetailsSchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccount: t.procedure
    .input(Schema.toStandardSchemaV1(AccountDetailsUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: AccountDetailsSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
