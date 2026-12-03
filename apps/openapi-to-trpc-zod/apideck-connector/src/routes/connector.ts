import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: ApisFilterSchema.exactOptional(),
      }),
    )
    .output(GetApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisIdResourcesResourceId: t.procedure
    .input(z.object({ id: z.string(), resource_id: z.string() }))
    .output(GetApiResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisIdResourcesResourceIdCoverage: t.procedure
    .input(z.object({ id: z.string(), resource_id: z.string() }))
    .output(GetApiResourceCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectors: t.procedure
    .input(
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: ConnectorsFilterSchema.exactOptional(),
      }),
    )
    .output(GetConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsIdDocsDocId: t.procedure
    .input(z.object({ id: z.string(), doc_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsIdResourcesResourceId: t.procedure
    .input(
      z.object({
        id: z.string(),
        resource_id: z.string(),
        unified_api: UnifiedApiIdSchema.exactOptional(),
      }),
    )
    .output(GetConnectorResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
