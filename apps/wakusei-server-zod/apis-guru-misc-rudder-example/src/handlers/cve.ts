import { os } from '@orpc/server'
import * as z from 'zod'
import { CveCheckSchema, CveDetailsSchema } from '../components'

export const getCve = os
  .route({
    method: 'GET',
    path: '/cve',
    tags: ['🧩 CVE'],
    summary: 'Get all CVE details',
    description: 'Get all CVE details',
    successDescription: 'CVE check result',
  })
  .output(
    z.object({
      action: z.literal('getAllCve').meta({ description: 'The id of the action' }),
      data: z.object({ CVEs: z.array(CveDetailsSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveCheck = os
  .route({
    method: 'POST',
    path: '/cve/check',
    tags: ['🧩 CVE'],
    summary: 'Trigger a CVE check',
    description: 'Trigger a CVE check',
    successDescription: 'CVE check result',
  })
  .output(
    z.object({
      action: z.literal('checkCVE').meta({ description: 'The id of the action' }),
      data: z.object({ cveChecks: z.array(CveCheckSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCveCheckConfig = os
  .route({
    method: 'GET',
    path: '/cve/check/config',
    tags: ['🧩 CVE'],
    summary: 'Get CVE check config',
    description: 'Get CVE check config',
    successDescription: 'CVE check config',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveCheckConfig = os
  .route({
    method: 'POST',
    path: '/cve/check/config',
    tags: ['🧩 CVE'],
    summary: 'Update cve check config',
    description: 'Update cve check config',
    successDescription: 'new CVE check config',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCveCheckLast = os
  .route({
    method: 'GET',
    path: '/cve/check/last',
    tags: ['🧩 CVE'],
    summary: 'Get last CVE check result',
    description: 'Get last CVE check result',
    successDescription: 'Last CVE check',
  })
  .output(
    z.object({
      action: z.literal('getLastCVECheck').meta({ description: 'The id of the action' }),
      data: z.object({ CVEChecks: z.array(CveCheckSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveList = os
  .route({
    method: 'POST',
    path: '/cve/list',
    tags: ['🧩 CVE'],
    summary: 'Get a list of CVE details',
    description: 'Get CVE details, from a list passed as parameter',
    successDescription: 'CVE list',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveUpdate = os
  .route({
    method: 'POST',
    path: '/cve/update/',
    tags: ['🧩 CVE'],
    summary: 'Update CVE database from remote source',
    description: 'Update CVE database from remote source',
    successDescription: 'updated CVE count',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveUpdateFs = os
  .route({
    method: 'POST',
    path: '/cve/update/fs',
    tags: ['🧩 CVE'],
    summary: 'Update CVE database from file system',
    description: 'Update CVE database from file system',
    successDescription: 'updated CVE count',
  })
  .output(
    z.object({
      action: z.literal('readCVEfromFS').meta({ description: 'The id of the action' }),
      data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
