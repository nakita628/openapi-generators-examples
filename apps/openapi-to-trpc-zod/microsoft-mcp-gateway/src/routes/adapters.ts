import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AdapterSchema } from '../components'

const t = initTRPC.create()

export const adaptersRouter = t.router({
  getAdapters: t.procedure.output(z.array(AdapterSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdapters: t.procedure
    .input(
      z.object({
        name: z.string(),
        imageName: z.string(),
        imageVersion: z.string(),
        description: z.string().exactOptional(),
      }),
    )
    .output(AdapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(AdapterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdaptersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        id: z.string().exactOptional(),
        imageName: z.string().exactOptional(),
        imageVersion: z.string().exactOptional(),
        environmentVariables: z.object({}).exactOptional(),
        replicaCount: z.int().exactOptional(),
        protocol: z.string().exactOptional(),
        connectionType: z.string().exactOptional(),
        description: z.string().exactOptional(),
        createdBy: z.string().exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        lastUpdatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AdapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdaptersName: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdaptersNameStatus: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        readyReplicas: z.int().exactOptional(),
        updatedReplicas: z.int().exactOptional(),
        availableReplicas: z.int().exactOptional(),
        image: z.string().exactOptional(),
        replicaStatus: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersNameLogs: t.procedure.input(z.object({ name: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdaptersNameMcp: t.procedure
    .input(
      z.object({
        name: z.string(),
        jsonrpc: z.literal('2.0'),
        id: z.xor([z.int(), z.string()]),
        method: z.string().meta({ examples: ['server/discover'] }),
        params: z.looseObject({
          _meta: z.object({
            'io.modelcontextprotocol/protocolVersion': z.literal('2026-07-28'),
            'io.modelcontextprotocol/clientCapabilities': z.object({}),
            'io.modelcontextprotocol/clientInfo': z
              .object({})
              .meta({
                description:
                  'Optional self-reported implementation metadata, not authenticated identity.',
              })
              .exactOptional(),
          }),
        }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
