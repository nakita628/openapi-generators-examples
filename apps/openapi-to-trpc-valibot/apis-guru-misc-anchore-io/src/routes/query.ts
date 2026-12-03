import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQueryImagesByPackage: t.procedure
    .input(
      v.object({
        name: v.string(),
        package_type: v.optional(v.string()),
        version: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PaginatedImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryImagesByVulnerability: t.procedure
    .input(
      v.object({
        vulnerability_id: v.string(),
        namespace: v.optional(v.string()),
        affected_package: v.optional(v.string()),
        severity: v.optional(
          v.picklist(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical']),
        ),
        vendor_only: v.optional(v.boolean(), true),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PaginatedVulnerableImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryVulnerabilities: t.procedure
    .input(
      v.object({
        id: v.array(v.string()),
        affected_package: v.optional(v.string()),
        affected_package_version: v.optional(v.string()),
        page: v.optional(v.string(), '1'),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        namespace: v.optional(v.array(v.string())),
      }),
    )
    .output(PaginatedVulnerabilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
