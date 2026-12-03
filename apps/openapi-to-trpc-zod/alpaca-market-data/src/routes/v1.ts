import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CorporateActionsRespSchema,
  DataQualitySchema,
  RegionSchema,
  SortSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CorporateActions: t.procedure
    .input(
      z.object({
        symbols: z.string().exactOptional(),
        cusips: z.string().exactOptional(),
        types: z.string().exactOptional(),
        region: RegionSchema.exactOptional(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        ids: z.string().exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        data_quality: DataQualitySchema.exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(CorporateActionsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
