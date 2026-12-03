import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const skmstRouter = t.router({
  postSkmstCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateParameters: Schema.optionalKey(
            Schema.Struct({
              DOB: Schema.String.annotate({
                description: 'Date of birth in DD-MM-YYYY format',
                jsonSchemaExamples: ['31-12-1980'],
              }),
              FullName: Schema.String.annotate({
                description: 'Full name',
                jsonSchemaExamples: ['Sunil Kumar'],
              }),
              RollNumber: Schema.String.annotate({
                description: 'Roll Number',
                jsonSchemaExamples: ['07275499643'],
              }),
              Sem: Schema.String.annotate({
                description: 'Semester',
                jsonSchemaExamples: ['1,2,3,4,Consolidated'],
              }),
              Session: Schema.String.annotate({
                description: 'Academic session',
                jsonSchemaExamples: ['Aug 2013,Aug 2014,Aug 2015,Aug 2016,Aug 2017'],
              }),
            }),
          ),
          consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
          format: Schema.Literal('pdf').annotate({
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
