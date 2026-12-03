import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        guid: z.uuid(),
        evidence_type: z.enum(['sending', 'clearing']).default('sending'),
      }),
    )
    .output(DocumentSubmissionEvidenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
