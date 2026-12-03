import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CveCheckSchema, CveDetailsSchema } from '../components'

const t = initTRPC.create()

export const cveRouter = t.router({
  getCve: t.procedure
    .output(
      z.object({
        action: z.literal('getAllCve').meta({ description: 'The id of the action' }),
        data: z.object({ CVEs: z.array(CveDetailsSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveCheck: t.procedure
    .output(
      z.object({
        action: z.literal('checkCVE').meta({ description: 'The id of the action' }),
        data: z.object({ cveChecks: z.array(CveCheckSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCveCheckConfig: t.procedure
    .output(
      z.object({
        action: z.literal('getCVECheckConfiguration').meta({ description: 'The id of the action' }),
        data: z.object({
          apiKey: z
            .string()
            .meta({ description: 'Token used by to contact the API to check CVE' })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            })
            .exactOptional(),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveCheckConfig: t.procedure
    .input(
      z
        .object({
          apiKey: z
            .string()
            .meta({ description: 'Token used by to contact the API to check CVE' })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            })
            .exactOptional(),
        })
        .meta({ description: 'CVE check config' }),
    )
    .output(
      z.object({
        action: z
          .literal('updateCVECheckConfiguration')
          .meta({ description: 'The id of the action' }),
        data: z.object({
          apiKey: z
            .string()
            .meta({ description: 'Token used by to contact the API to check CVE' })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            })
            .exactOptional(),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCveCheckLast: t.procedure
    .output(
      z.object({
        action: z.literal('getLastCVECheck').meta({ description: 'The id of the action' }),
        data: z.object({ CVEChecks: z.array(CveCheckSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveList: t.procedure
    .input(
      z
        .object({
          cveIds: z
            .array(z.string().meta({ description: 'CVE id', examples: ['CVE-2019-5953'] }))
            .exactOptional(),
        })
        .meta({ description: 'cveList' }),
    )
    .output(
      z.object({
        action: z.literal('getCVEList').meta({ description: 'The id of the action' }),
        data: z.object({ CVEs: z.array(CveDetailsSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveUpdate: t.procedure
    .input(
      z
        .object({
          url: z
            .string()
            .meta({
              description: 'Url used to update CVE, will default to one set in config',
              examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
            })
            .exactOptional(),
          years: z
            .array(
              z
                .string()
                .meta({ description: 'Year of the CVE archive to download', examples: ['2019'] }),
            )
            .exactOptional(),
        })
        .meta({ description: 'CVE update config' }),
    )
    .output(
      z.object({
        action: z.literal('updateCVE').meta({ description: 'The id of the action' }),
        data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveUpdateFs: t.procedure
    .output(
      z.object({
        action: z.literal('readCVEfromFS').meta({ description: 'The id of the action' }),
        data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
