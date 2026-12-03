import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const documentRouter = t.router({
  getDocumentIdAspectIdCivixIndexIdCivixDocumentId: t.procedure
    .input(
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString: t.procedure
    .input(
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
        searchString: z.string().default('water'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml: t.procedure
    .input(
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString: t.procedure
    .input(
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
        searchString: z.string().default('water'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
