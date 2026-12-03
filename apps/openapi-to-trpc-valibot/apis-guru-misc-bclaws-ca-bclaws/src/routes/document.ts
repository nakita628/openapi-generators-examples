import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const documentRouter = t.router({
  getDocumentIdAspectIdCivixIndexIdCivixDocumentId: t.procedure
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
        civixIndexId: v.optional(v.string(), 'statreg'),
        civixDocumentId: v.optional(v.string(), '01009_01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString: t.procedure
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
        civixIndexId: v.optional(v.string(), 'statreg'),
        civixDocumentId: v.optional(v.string(), '01009_01'),
        searchString: v.optional(v.string(), 'water'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml: t.procedure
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
        civixIndexId: v.optional(v.string(), 'statreg'),
        civixDocumentId: v.optional(v.string(), '01009_01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString: t.procedure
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
        civixIndexId: v.optional(v.string(), 'statreg'),
        civixDocumentId: v.optional(v.string(), '01009_01'),
        searchString: v.optional(v.string(), 'water'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
