import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CourtCoverageSchema } from '../components'

const t = initTRPC.create()

export const courtCoverageRouter = t.router({
  getCourtCoverageCourtId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['CORTV4vCEaKrhystBz'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtCoverageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
