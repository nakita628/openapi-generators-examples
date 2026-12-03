import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQueryImagesByPackage: t.procedure
    .input(
      z.object({
        name: z.string(),
        package_type: z.string().exactOptional(),
        version: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(PaginatedImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryImagesByVulnerability: t.procedure
    .input(
      z.object({
        vulnerability_id: z.string(),
        namespace: z.string().exactOptional(),
        affected_package: z.string().exactOptional(),
        severity: z
          .enum(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical'])
          .exactOptional(),
        vendor_only: z.boolean().default(true).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(PaginatedVulnerableImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryVulnerabilities: t.procedure
    .input(
      z.object({
        id: z.array(z.string()),
        affected_package: z.string().exactOptional(),
        affected_package_version: z.string().exactOptional(),
        page: z.string().default('1').exactOptional(),
        limit: z.int().exactOptional(),
        namespace: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PaginatedVulnerabilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
