import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApisFilterSchema,
  ConnectorsFilterSchema,
  GetApiResourceCoverageResponseSchema,
  GetApiResourceResponseSchema,
  GetApiResponseSchema,
  GetApisResponseSchema,
  GetConnectorResourceResponseSchema,
  GetConnectorResponseSchema,
  GetConnectorsResponseSchema,
  UnifiedApiIdSchema,
} from '../components'

const t = initTRPC.create()

export const connectorRouter = t.router({
  getConnectorApis: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(ApisFilterSchema),
      }),
    )
    .output(GetApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisIdResourcesResourceId: t.procedure
    .input(v.object({ id: v.string(), resource_id: v.string() }))
    .output(GetApiResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisIdResourcesResourceIdCoverage: t.procedure
    .input(v.object({ id: v.string(), resource_id: v.string() }))
    .output(GetApiResourceCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectors: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(ConnectorsFilterSchema),
      }),
    )
    .output(GetConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsIdDocsDocId: t.procedure
    .input(v.object({ id: v.string(), doc_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsIdResourcesResourceId: t.procedure
    .input(
      v.object({
        id: v.string(),
        resource_id: v.string(),
        unified_api: v.optional(UnifiedApiIdSchema),
      }),
    )
    .output(GetConnectorResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
