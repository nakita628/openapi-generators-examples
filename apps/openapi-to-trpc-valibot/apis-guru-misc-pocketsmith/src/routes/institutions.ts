import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountSchema, InstitutionSchema } from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutionsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(InstitutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstitutionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        currency_code: v.optional(
          v.pipe(
            v.string(),
            v.description('A new currency code for the institution.'),
            v.metadata({ examples: ['NZD'] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('A new title for the institution.'),
            v.metadata({ examples: ['Bank of Foo'] }),
          ),
        ),
      }),
    )
    .output(InstitutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstitutionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        merge_into_institution_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstitutionsIdAccounts: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
