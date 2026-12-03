import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreditCastSchema, CreditCrewSchema, PersonDetailsSchema } from '../components'

const t = initTRPC.create()

export const personRouter = t.router({
  getPersonPersonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.Number.annotate({ jsonSchemaExamples: [287] }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonPersonIdCombinedCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.Number.annotate({ jsonSchemaExamples: [287] }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.optionalKey(Schema.Array(CreditCastSchema)),
          crew: Schema.optionalKey(Schema.Array(CreditCrewSchema)),
          id: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
