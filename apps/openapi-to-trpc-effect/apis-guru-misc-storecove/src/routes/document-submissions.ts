import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DocumentSubmissionEvidenceSchema,
  DocumentSubmissionResultSchema,
  DocumentSubmissionSchema,
} from '../components'

const t = initTRPC.create()

export const documentSubmissionsRouter = t.router({
  postDocumentSubmissions: t.procedure
    .input(Schema.toStandardSchemaV1(DocumentSubmissionSchema))
    .output(Schema.toStandardSchemaV1(DocumentSubmissionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentSubmissionsGuidEvidenceEvidenceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          evidence_type: Schema.Literals(['sending', 'clearing']).pipe(
            Schema.withDecodingDefault(Effect.succeed('sending')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSubmissionEvidenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
