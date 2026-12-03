import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountSchema, InstitutionSchema } from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(InstitutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstitutionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        currency_code: z
          .string()
          .meta({ description: 'A new currency code for the institution.', examples: ['NZD'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'A new title for the institution.', examples: ['Bank of Foo'] })
          .exactOptional(),
      }),
    )
    .output(InstitutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstitutionsId: t.procedure
    .input(z.object({ id: z.int(), merge_into_institution_id: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstitutionsIdAccounts: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
