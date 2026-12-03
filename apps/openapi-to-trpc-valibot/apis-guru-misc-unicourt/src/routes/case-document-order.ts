import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CaseDocumentOrderCallbackListResponseSchema,
  CaseDocumentOrderCallbackSchema,
  CaseDocumentOrderRequestSchema,
} from '../components'

const t = initTRPC.create()

export const caseDocumentOrderRouter = t.router({
  putCaseDocumentOrder: t.procedure
    .input(CaseDocumentOrderRequestSchema)
    .output(CaseDocumentOrderCallbackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseDocumentOrderCallbacks: t.procedure
    .input(
      v.object({
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
        status: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETE', 'FAILURE'])),
        pageNumber: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(CaseDocumentOrderCallbackListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId: t.procedure
    .input(v.object({ caseDocumentOrderCallbackId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseDocumentOrderCallbackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
