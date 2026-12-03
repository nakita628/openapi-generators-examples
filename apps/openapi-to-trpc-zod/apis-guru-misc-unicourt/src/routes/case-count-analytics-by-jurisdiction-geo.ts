import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByJurisdictionGeoResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByJurisdictionGeoRouter = t.router({
  getCaseCountAnalyticsByJurisdictionGeo: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByJurisdictionGeoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
