import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const fitcerRouter = t.router({
  postFitcerCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              FullName: Schema.String.annotate({
                description: 'Full name',
                jsonSchemaExamples: ['Sunil Kumar'],
              }),
              UID: Schema.String.annotate({
                description: 'Aadhaar number',
                jsonSchemaExamples: ['123412341234'],
              }),
              chasis_no: Schema.String.annotate({
                description: 'Chassis No',
                jsonSchemaExamples: ['MBLKC12EFBGJ08420'],
              }),
              reg_no: Schema.String.annotate({
                description: 'Vehicle Registration No',
                jsonSchemaExamples: ['DL01AA0101'],
              }),
              swd_name: Schema.String.annotate({
                description: 'Son / Wife / Daughter of',
                jsonSchemaExamples: ['Person Name'],
              }),
            }),
          ),
          consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
          format: Schema.Literals(['xml', 'pdf']).annotate({
            description: 'The format of the certificate in response.',
          }),
          txnId: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'A unique transaction id for this request in UUID format. It is used for tracking the request.',
            jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
