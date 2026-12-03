import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthReady: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthVendors: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Displayable name of the Vendor',
                jsonSchemaExamples: ['Tesla'],
              }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE']).annotate({
                description: 'Ready-state of the Vendor',
                jsonSchemaExamples: ['READY'],
              }),
            ),
            vendor: Schema.optionalKey(Paths1me1vendors1VendorDeleteParameters0Schema),
          }).annotate({ description: 'Vendor status and metadata' }),
        ).annotate({
          jsonSchemaExamples: [
            [
              { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
              { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
              { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
