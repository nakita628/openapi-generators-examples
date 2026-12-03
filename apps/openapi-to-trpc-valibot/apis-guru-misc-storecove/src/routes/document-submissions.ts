import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocumentSubmissionEvidenceSchema,
  DocumentSubmissionResultSchema,
  DocumentSubmissionSchema,
} from '../components'

const t = initTRPC.create()

export const documentSubmissionsRouter = t.router({
  postDocumentSubmissions: t.procedure
    .input(DocumentSubmissionSchema)
    .output(DocumentSubmissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentSubmissionsGuidEvidenceEvidenceType: t.procedure
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        evidence_type: v.optional(v.picklist(['sending', 'clearing']), 'sending'),
      }),
    )
    .output(DocumentSubmissionEvidenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
