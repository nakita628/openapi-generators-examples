import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const contentRouter = t.router({
  getContentAspectId: t.procedure
    .input(
      v.object({
        aspectId: v.optional(
          v.picklist([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]),
          'complete',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentAspectIdCivixDocumentId: t.procedure
    .input(
      v.object({
        aspectId: v.optional(
          v.picklist([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]),
          'complete',
        ),
        civixDocumentId: v.optional(v.string(), 'statreg'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
