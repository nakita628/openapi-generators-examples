import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PartyAttorneyAssociationsSchema, PartySchema } from '../components'

const t = initTRPC.create()

export const partyRouter = t.router({
  getPartyPartyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartyPartyIdAssociatedAttorneys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartyAttorneyAssociationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
